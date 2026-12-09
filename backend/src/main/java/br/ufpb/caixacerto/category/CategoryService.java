package br.ufpb.caixacerto.category;

import br.ufpb.caixacerto.common.exception.BusinessRuleException;
import br.ufpb.caixacerto.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

/** US06: categorias prontas + categorias criadas pelo usuário. */
@Service
@RequiredArgsConstructor
public class CategoryService {

    public static final List<String> DEFAULT_CATEGORIES = List.of("Material", "Aluguel", "Divulgação", "Taxas", "Outros");
    public static final String DEFAULT_CATEGORY = "Outros";

    private static final int MAX_CUSTOM = 10;
    private static final Pattern VALID_NAME = Pattern.compile("^[\\p{L}\\p{N} ]{2,20}$");

    private final CategoryRepository categoryRepository;

    /** Categorias prontas primeiro, depois as do usuário. */
    @Transactional(readOnly = true)
    public List<String> listAll(User user) {
        List<String> all = new ArrayList<>(DEFAULT_CATEGORIES);
        categoryRepository.findByUserOrderByNameAsc(user).forEach(c -> all.add(c.getName()));
        return all;
    }

    /** Cria a categoria. Se já existir (sem diferenciar maiúsculas), reaproveita a existente. */
    @Transactional
    public String create(User user, String rawName) {
        String name = rawName == null ? "" : rawName.trim().replaceAll("\\s+", " ");

        if (!VALID_NAME.matcher(name).matches()) {
            throw new BusinessRuleException("Use de 2 a 20 letras ou números no nome da categoria.", "name");
        }

        for (String d : DEFAULT_CATEGORIES) {
            if (d.equalsIgnoreCase(name)) {
                return d;
            }
        }

        var existing = categoryRepository.findByUserAndNameIgnoreCase(user, name);
        if (existing.isPresent()) {
            return existing.get().getName();
        }

        if (categoryRepository.countByUser(user) >= MAX_CUSTOM) {
            throw new BusinessRuleException("Você já tem " + MAX_CUSTOM + " categorias próprias.", "name");
        }

        Category saved = categoryRepository.save(Category.builder().user(user).name(name).build());
        return saved.getName();
    }

    /** Devolve o nome oficial da categoria; se não existir para esse usuário, usa "Outros". */
    @Transactional(readOnly = true)
    public String resolve(User user, String name) {
        if (name == null) {
            return DEFAULT_CATEGORY;
        }
        for (String d : DEFAULT_CATEGORIES) {
            if (d.equalsIgnoreCase(name.trim())) {
                return d;
            }
        }
        return categoryRepository.findByUserAndNameIgnoreCase(user, name.trim())
                .map(Category::getName)
                .orElse(DEFAULT_CATEGORY);
    }
}
