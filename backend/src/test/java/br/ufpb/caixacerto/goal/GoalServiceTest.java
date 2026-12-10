package br.ufpb.caixacerto.goal;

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

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GoalServiceTest {

    @Mock
    private GoalRepository goalRepository;

    @Mock
    private User user;

    @InjectMocks
    private GoalService goalService;

    // ==================== CA01 ====================
    @Test
    @DisplayName("CA01: Dado usuário autenticado, quando cria meta válida, então salva e devolve meta com progresso 0%")
    void ca01_criarMetaValida_deveSalvarEDevolverComProgressoZero() {
        // DADO (Arrange): meta válida
        when(goalRepository.save(any(Goal.class))).thenAnswer(inv -> {
            Goal g = inv.getArgument(0);
            return Goal.builder().id(1).user(g.getUser()).name(g.getName())
                    .targetValueCents(g.getTargetValueCents()).deadline(g.getDeadline())
                    .objective(g.getObjective()).contributedCents(0).build();
        });

        // QUANDO (Act): cria meta
        GoalService.GoalDTO dto = new GoalService.GoalDTO("Curso", 50000, LocalDate.now().plusDays(30), "estudo");
        Goal resultado = goalService.create(user, dto);

        // ENTÃO (Assert): meta salva com progresso 0%
        assertNotNull(resultado);
        assertEquals("Curso", resultado.getName());
        assertEquals(50000, resultado.getTargetValueCents());
        assertEquals(0, resultado.getContributedCents());
        assertEquals(0, resultado.getProgressPercent());
        verify(goalRepository).save(any(Goal.class));
    }

    // ==================== CA02 ====================
    @ParameterizedTest
    @ValueSource(longs = {0, -1, -100})
    @DisplayName("CA02: Dado usuário, quando cria meta com valor <= 0, então lança BusinessRuleException e não salva")
    void ca02_criarMetaValorInvalido_deveLancarExcecaoENaoSalvar(long valorInvalido) {
        // DADO (Arrange): sem configuração extra

        // QUANDO (Act) & ENTÃO (Assert): lança exceção
        GoalService.GoalDTO dto = new GoalService.GoalDTO("Meta", valorInvalido, LocalDate.now().plusDays(30), "outro");
        BusinessRuleException ex = assertThrows(BusinessRuleException.class,
                () -> goalService.create(user, dto));

        assertEquals("O valor da meta deve ser maior que zero", ex.getMessage());
        verify(goalRepository, never()).save(any());
    }

    // ==================== CA03 ====================
    @Test
    @DisplayName("CA03: Dado usuário, quando cria meta com prazo no passado, então lança BusinessRuleException e não salva")
    void ca03_criarMetaPrazoPassado_deveLancarExcecaoENaoSalvar() {
        // DADO (Arrange): prazo ontem
        LocalDate ontem = LocalDate.now().minusDays(1);

        // QUANDO (Act) & ENTÃO (Assert): lança exceção
        GoalService.GoalDTO dto = new GoalService.GoalDTO("Meta", 50000, ontem, "outro");
        BusinessRuleException ex = assertThrows(BusinessRuleException.class,
                () -> goalService.create(user, dto));

        assertEquals("O prazo deve ser uma data futura", ex.getMessage());
        verify(goalRepository, never()).save(any());
    }

    // ==================== CA04 ====================
    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {"   ", "\t", "\n"})
    @DisplayName("CA04: Dado usuário, quando cria meta com nome nulo/vazio/espaços, então lança BusinessRuleException e não salva")
    void ca04_criarMetaNomeInvalido_deveLancarExcecaoENaoSalvar(String nomeInvalido) {
        // DADO (Arrange): sem configuração extra

        // QUANDO (Act) & ENTÃO (Assert): lança exceção
        GoalService.GoalDTO dto = new GoalService.GoalDTO(nomeInvalido, 50000, LocalDate.now().plusDays(30), "outro");
        BusinessRuleException ex = assertThrows(BusinessRuleException.class,
                () -> goalService.create(user, dto));

        assertEquals("O nome da meta é obrigatório", ex.getMessage());
        verify(goalRepository, never()).save(any());
    }

    // ==================== CA05 ====================
    @Test
    @DisplayName("CA05: Dado usuário com 2 metas, quando lista, então retorna ordenadas por prazo (mais próxima primeiro)")
    void ca05_listarMetas_deveRetornarOrdenadasPorPrazo() {
        // DADO (Arrange): 2 metas com prazos diferentes
        Goal meta1 = Goal.builder().id(1).user(user).name("Meta A").targetValueCents(10000)
                .deadline(LocalDate.now().plusDays(10)).objective("lazer").contributedCents(0).build();
        Goal meta2 = Goal.builder().id(2).user(user).name("Meta B").targetValueCents(20000)
                .deadline(LocalDate.now().plusDays(5)).objective("estudo").contributedCents(0).build();
        when(goalRepository.findByUserOrderByDeadlineAsc(user)).thenReturn(List.of(meta2, meta1));

        // QUANDO (Act): lista metas
        List<Goal> resultado = goalService.listAll(user);

        // ENTÃO (Assert): ordenadas por prazo ascendente
        assertEquals(2, resultado.size());
        assertEquals("Meta B", resultado.get(0).getName()); // prazo mais próximo primeiro
        assertEquals("Meta A", resultado.get(1).getName());
    }

    // ==================== CA06 ====================
    @Test
    @DisplayName("CA06: Dado meta de R$ 500,00 com R$ 0 aportado, quando aporta R$ 150,00, então progresso = 30%")
    void ca06_aportarNaMeta_deveAtualizarProgresso() {
        // DADO (Arrange): meta existente
        Goal meta = Goal.builder().id(1).user(user).name("Curso").targetValueCents(50000)
                .deadline(LocalDate.now().plusDays(30)).objective("estudo").contributedCents(0).build();
        when(goalRepository.findByIdAndUser(1, user)).thenReturn(Optional.of(meta));
        when(goalRepository.save(any(Goal.class))).thenAnswer(inv -> inv.getArgument(0));

        // QUANDO (Act): aporta 15000 centavos (R$ 150,00)
        Goal resultado = goalService.contribute(user, 1, 15000);

        // ENTÃO (Assert): progresso 30%, aportado = 15000
        assertEquals(15000, resultado.getContributedCents());
        assertEquals(30, resultado.getProgressPercent());
        verify(goalRepository).save(any(Goal.class));
    }

    // ==================== CA07 ====================
    @Test
    @DisplayName("CA07: Dado meta de R$ 500,00 com R$ 450,00 aportado, quando aporta R$ 100,00, então progresso teto 100%")
    void ca07_aportarAcimaDoTotal_deveLimitarProgressoEm100() {
        // DADO (Arrange): meta já com 45000 aportado
        Goal meta = Goal.builder().id(1).user(user).name("Curso").targetValueCents(50000)
                .deadline(LocalDate.now().plusDays(30)).objective("estudo").contributedCents(45000).build();
        when(goalRepository.findByIdAndUser(1, user)).thenReturn(Optional.of(meta));
        when(goalRepository.save(any(Goal.class))).thenAnswer(inv -> inv.getArgument(0));

        // QUANDO (Act): aporta mais 10000 (total seria 55000 > 50000)
        Goal resultado = goalService.contribute(user, 1, 10000);

        // ENTÃO (Assert): progresso 100%, aportado = target (teto)
        assertEquals(50000, resultado.getContributedCents());
        assertEquals(100, resultado.getProgressPercent());
        verify(goalRepository).save(any(Goal.class));
    }

    // ==================== CA08 ====================
    @Test
    @DisplayName("CA08: Dado meta existente, quando edita nome e valor, então atualiza e recalcula progresso")
    void ca08_editarMeta_deveAtualizarERecalcularProgresso() {
        // DADO (Arrange): meta com 15000 aportado de 50000 (30%)
        Goal meta = Goal.builder().id(1).user(user).name("Curso").targetValueCents(50000)
                .deadline(LocalDate.now().plusDays(30)).objective("estudo").contributedCents(15000).build();
        when(goalRepository.findByIdAndUser(1, user)).thenReturn(Optional.of(meta));
        when(goalRepository.save(any(Goal.class))).thenAnswer(inv -> inv.getArgument(0));

        // QUANDO (Act): edita para valor 60000 (progresso vira 15000/60000 = 25%)
        GoalService.GoalDTO dto = new GoalService.GoalDTO("Novo Curso", 60000, LocalDate.now().plusDays(60), "estudo");
        Goal resultado = goalService.update(user, 1, dto);

        // ENTÃO (Assert): nome e valor atualizados, progresso recalculado
        assertEquals("Novo Curso", resultado.getName());
        assertEquals(60000, resultado.getTargetValueCents());
        assertEquals(25, resultado.getProgressPercent()); // 15000/60000 = 25%
        assertEquals(15000, resultado.getContributedCents()); // aportado não muda
        verify(goalRepository).save(any(Goal.class));
    }

    // ==================== CA09 ====================
    @Test
    @DisplayName("CA09: Dado meta existente, quando exclui, então remove e não aparece mais na listagem")
    void ca09_excluirMeta_deveRemoverENaoAparecerMais() {
        // DADO (Arrange): meta existe
        Goal meta = Goal.builder().id(1).user(user).name("Curso").targetValueCents(50000)
                .deadline(LocalDate.now().plusDays(30)).objective("estudo").contributedCents(0).build();
        when(goalRepository.findByIdAndUser(1, user)).thenReturn(Optional.of(meta));
        when(goalRepository.findByUserOrderByDeadlineAsc(user)).thenReturn(Collections.emptyList());

        // QUANDO (Act): exclui meta
        goalService.delete(user, 1);

        // ENTÃO (Assert): deletou e listagem vazia
        verify(goalRepository).delete(meta);
        List<Goal> lista = goalService.listAll(user);
        assertTrue(lista.isEmpty());
    }

    // ==================== Extras: erros de busca ====================
    @Test
    @DisplayName("Extra: Dado ID inexistente, quando busca para aporte, então lança ResourceNotFoundException")
    void extra_aportarMetaInexistente_deveLancarExcecao() {
        // DADO (Arrange): meta não encontrada
        when(goalRepository.findByIdAndUser(999, user)).thenReturn(Optional.empty());

        // QUANDO (Act) & ENTÃO (Assert)
        assertThrows(br.ufpb.caixacerto.common.exception.ResourceNotFoundException.class,
                () -> goalService.contribute(user, 999, 10000));
        verify(goalRepository, never()).save(any());
    }

    @Test
    @DisplayName("Extra: Dado ID de outro usuário, quando tenta acessar, então lança ResourceNotFoundException")
    void extra_acessarMetaOutroUsuario_deveLancarExcecao() {
        // DADO (Arrange): meta não encontrada para este usuário
        when(goalRepository.findByIdAndUser(1, user)).thenReturn(Optional.empty());

        // QUANDO (Act) & ENTÃO (Assert)
        assertThrows(br.ufpb.caixacerto.common.exception.ResourceNotFoundException.class,
                () -> goalService.contribute(user, 1, 10000));
        verify(goalRepository, never()).save(any());
    }
}

