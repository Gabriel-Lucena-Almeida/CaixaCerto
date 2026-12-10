package br.ufpb.caixacerto.category;

import br.ufpb.caixacerto.common.exception.BusinessRuleException;
import br.ufpb.caixacerto.user.User;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private User user;

    @InjectMocks
    private CategoryService categoryService;

    // ==================== CA01 ====================
    @Test
    @DisplayName("CA01: Dado um usuário sem categorias próprias, quando cria 'Ferramentas', então salva e devolve 'Ferramentas'")
    void ca01_criarCategoriaNova_deveSalvarEDevolverNome() {
        // DADO (Arrange): usuário sem categorias, categoria não existe
        when(categoryRepository.countByUser(user)).thenReturn(0L);
        when(categoryRepository.findByUserAndNameIgnoreCase(user, "Ferramentas")).thenReturn(Optional.empty());
        when(categoryRepository.save(any(Category.class))).thenAnswer(inv -> {
            Category c = inv.getArgument(0);
            return Category.builder().user(c.getUser()).name(c.getName()).build();
        });

        // QUANDO (Act): cria a categoria
        String resultado = categoryService.create(user, "Ferramentas");

        // ENTÃO (Assert): devolve o nome e salvou
        assertEquals("Ferramentas", resultado);
        verify(categoryRepository).save(any(Category.class));
    }

    // ==================== CA02 ====================
    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {"A", "Abcdefghijklmnopqrstuvwxyz", "Mat@", "Com Símbolo!"})
    @DisplayName("CA02: Dado usuário, quando cria categoria com nome inválido (nulo, vazio, 1 letra, >20 chars, símbolos), então lança BusinessRuleException e não salva")
    void ca02_criarCategoriaNomeInvalido_deveLancarExcecaoENaoSalvar(String nomeInvalido) {
        // DADO (Arrange): mocks não precisam de configuração extra

        // QUANDO (Act) & ENTÃO (Assert): lança exceção
        BusinessRuleException ex = assertThrows(BusinessRuleException.class,
                () -> categoryService.create(user, nomeInvalido));

        assertEquals("Use de 2 a 20 letras ou números no nome da categoria.", ex.getMessage());

        // ENTÃO (Assert): nada foi salvo
        verify(categoryRepository, never()).save(any());
    }

    // ==================== CA03 ====================
    @Test
    @DisplayName("CA03: Dado usuário que já tem 'Ferramentas', quando cria 'ferramentas', então devolve 'Ferramentas' e não salva outra")
    void ca03_criarCategoriaJaExistente_usuario_naoSalvaDuplicada() {
        // DADO (Arrange): categoria já existe para o usuário
        Category existente = Category.builder().user(user).name("Ferramentas").build();
        when(categoryRepository.findByUserAndNameIgnoreCase(user, "ferramentas")).thenReturn(Optional.of(existente));

        // QUANDO (Act): tenta criar com nome diferente (case-insensitive)
        String resultado = categoryService.create(user, "ferramentas");

        // ENTÃO (Assert): devolve a existente e não salvou nova
        assertEquals("Ferramentas", resultado);
        verify(categoryRepository, never()).save(any());
    }

    // ==================== CA04 ====================
    @Test
    @DisplayName("CA04: Dado qualquer usuário, quando cria 'material', então devolve 'Material' (pronta) e não salva")
    void ca04_criarCategoriaPronta_material_deveDevolverProntaENaoSalvar() {
        // DADO (Arrange): nenhuma configuração necessária, categoria é da lista padrão

        // QUANDO (Act): cria categoria que já é padrão (case-insensitive)
        String resultado = categoryService.create(user, "material");

        // ENTÃO (Assert): devolve a categoria padrão oficial e não salvou
        assertEquals("Material", resultado);
        verify(categoryRepository, never()).save(any());
    }

    // ==================== CA05 ====================
    @Test
    @DisplayName("CA05: Dado usuário com 10 categorias próprias, quando cria nova, então lança BusinessRuleException e não salva")
    void ca05_criarCategoriaLimite10_deveLancarExcecaoENaoSalvar() {
        // DADO (Arrange): usuário já tem 10 categorias
        when(categoryRepository.countByUser(user)).thenReturn(10L);
        when(categoryRepository.findByUserAndNameIgnoreCase(user, "Nova")).thenReturn(Optional.empty());

        // QUANDO (Act) & ENTÃO (Assert): lança exceção
        BusinessRuleException ex = assertThrows(BusinessRuleException.class,
                () -> categoryService.create(user, "Nova"));

        assertEquals("Você já tem 10 categorias próprias.", ex.getMessage());

        // ENTÃO (Assert): nada foi salvo
        verify(categoryRepository, never()).save(any());
    }

    // ==================== CA06 ====================
    @Test
    @DisplayName("CA06: Dado usuário com categorias próprias, quando lista, então as 5 prontas vêm primeiro e depois as dele")
    void ca06_listarCategorias_deveVirProntasPrimeiroDepoisProprias() {
        // DADO (Arrange): usuário tem 2 categorias próprias
        Category c1 = Category.builder().user(user).name("Ferramentas").build();
        Category c2 = Category.builder().user(user).name("Transporte").build();
        when(categoryRepository.findByUserOrderByNameAsc(user)).thenReturn(List.of(c1, c2));

        // QUANDO (Act): lista todas
        List<String> resultado = categoryService.listAll(user);

        // ENTÃO (Assert): 5 prontas + 2 próprias = 7, ordem correta
        assertEquals(7, resultado.size());
        // Primeiras 5 são as padrão
        assertEquals(List.of("Material", "Aluguel", "Divulgação", "Taxas", "Outros"), resultado.subList(0, 5));
        // Depois as do usuário (ordenadas alfabeticamente)
        assertEquals(List.of("Ferramentas", "Transporte"), resultado.subList(5, 7));
    }

    // ==================== CA07 ====================
    @Test
    @DisplayName("CA07: Dado nome que não existe para o usuário, quando resolve, então devolve 'Outros'")
    void ca07_resolverCategoriaInexistente_deveDevolverOutros() {
        // DADO (Arrange): categoria não existe nem na padrão nem no usuário
        when(categoryRepository.findByUserAndNameIgnoreCase(user, "Inexistente")).thenReturn(Optional.empty());

        // QUANDO (Act): resolve a categoria
        String resultado = categoryService.resolve(user, "Inexistente");

        // ENTÃO (Assert): devolve "Outros"
        assertEquals("Outros", resultado);
    }

    // ==================== CA07 extra: resolve nulo ====================
    @Test
    @DisplayName("CA07 extra: Dado nome nulo, quando resolve, então devolve 'Outros'")
    void ca07_resolverCategoriaNula_deveDevolverOutros() {
        // DADO (Arrange): sem configuração necessária

        // QUANDO (Act): resolve com nulo
        String resultado = categoryService.resolve(user, null);

        // ENTÃO (Assert): devolve "Outros"
        assertEquals("Outros", resultado);
    }

    // ==================== CA07 extra: resolve categoria padrão ====================
    @Test
    @DisplayName("CA07 extra: Dado nome de categoria padrão, quando resolve, então devolve o nome oficial")
    void ca07_resolverCategoriaPadrao_deveDevolverNomeOficial() {
        // DADO (Arrange): sem configuração necessária

        // QUANDO (Act): resolve categoria padrão com case diferente
        String resultado = categoryService.resolve(user, "material");

        // ENTÃO (Assert): devolve "Material" (nome oficial)
        assertEquals("Material", resultado);
    }

    // ==================== CA07 extra: resolve categoria do usuário ====================
    @Test
    @DisplayName("CA07 extra: Dado nome de categoria própria do usuário, quando resolve, então devolve o nome salvo")
    void ca07_resolverCategoriaPropria_deveDevolverNomeSalvo() {
        // DADO (Arrange): categoria própria existe
        Category c = Category.builder().user(user).name("Ferramentas").build();
        when(categoryRepository.findByUserAndNameIgnoreCase(user, "Ferramentas")).thenReturn(Optional.of(c));

        // QUANDO (Act): resolve
        String resultado = categoryService.resolve(user, "Ferramentas");

        // ENTÃO (Assert): devolve o nome salvo
        assertEquals("Ferramentas", resultado);
    }
}