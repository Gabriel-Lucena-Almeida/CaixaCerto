package br.ufpb.caixacerto.goal;

import br.ufpb.caixacerto.common.exception.BusinessRuleException;
import br.ufpb.caixacerto.common.exception.ResourceNotFoundException;
import br.ufpb.caixacerto.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

/** US08: Metas com progresso percentual. */
@Service
@RequiredArgsConstructor
public class GoalService {

    private final GoalRepository goalRepository;

    /** Cria uma nova meta. */
    @Transactional
    public Goal create(User user, GoalDTO dto) {
        validateCreate(dto);

        Goal goal = Goal.builder()
                .user(user)
                .name(dto.name().trim())
                .targetValueCents(dto.targetValueCents())
                .deadline(dto.deadline())
                .objective(dto.objective() != null ? dto.objective().trim() : null)
                .contributedCents(0L)
                .build();

        return goalRepository.save(goal);
    }

    /** Lista metas do usuário ordenadas por prazo (mais próxima primeiro). */
    @Transactional(readOnly = true)
    public List<Goal> listAll(User user) {
        return goalRepository.findByUserOrderByDeadlineAsc(user);
    }

    /** Aporta valor na meta (atualiza progresso). */
    @Transactional
    public Goal contribute(User user, Integer goalId, long amountCents) {
        if (amountCents <= 0) {
            throw new BusinessRuleException("O valor do aporte deve ser maior que zero", "amount");
        }
        Goal goal = getOwnedGoal(user, goalId);

        long novoAportado = goal.getContributedCents() + amountCents;
        goal.setContributedCents(Math.min(novoAportado, goal.getTargetValueCents()));

        return goalRepository.save(goal);
    }

    /** Atualiza meta (nome, valor, prazo, objetivo) e recalcula progresso. */
    @Transactional
    public Goal update(User user, Integer goalId, GoalDTO dto) {
        validateUpdate(dto);

        Goal goal = getOwnedGoal(user, goalId);

        goal.setName(dto.name().trim());
        goal.setTargetValueCents(dto.targetValueCents());
        goal.setDeadline(dto.deadline());
        goal.setObjective(dto.objective() != null ? dto.objective().trim() : null);

        // Recalcula progresso mantendo o valor aportado (teto no novo target)
        long aportado = goal.getContributedCents();
        if (aportado > dto.targetValueCents()) {
            goal.setContributedCents(dto.targetValueCents());
        }

        return goalRepository.save(goal);
    }

    /** Exclui meta do usuário. */
    @Transactional
    public void delete(User user, Integer goalId) {
        Goal goal = getOwnedGoal(user, goalId);
        goalRepository.delete(goal);
    }

    /** Busca meta garantindo que pertence ao usuário. */
    private Goal getOwnedGoal(User user, Integer goalId) {
        return goalRepository.findByIdAndUser(goalId, user)
                .orElseThrow(() -> new ResourceNotFoundException("Meta não encontrada"));
    }

    private void validateCreate(GoalDTO dto) {
        if (dto.name() == null || dto.name().trim().isEmpty()) {
            throw new BusinessRuleException("O nome da meta é obrigatório", "name");
        }
        if (dto.targetValueCents() <= 0) {
            throw new BusinessRuleException("O valor da meta deve ser maior que zero", "targetValueCents");
        }
        if (dto.deadline() == null || !dto.deadline().isAfter(LocalDate.now())) {
            throw new BusinessRuleException("O prazo deve ser uma data futura", "deadline");
        }
    }

    private void validateUpdate(GoalDTO dto) {
        if (dto.name() == null || dto.name().trim().isEmpty()) {
            throw new BusinessRuleException("O nome da meta é obrigatório", "name");
        }
        if (dto.targetValueCents() <= 0) {
            throw new BusinessRuleException("O valor da meta deve ser maior que zero", "targetValueCents");
        }
        if (dto.deadline() == null || !dto.deadline().isAfter(LocalDate.now())) {
            throw new BusinessRuleException("O prazo deve ser uma data futura", "deadline");
        }
    }

    /** DTO para entrada de dados da meta. */
    public record GoalDTO(
            String name,
            long targetValueCents,
            LocalDate deadline,
            String objective
    ) {}
}