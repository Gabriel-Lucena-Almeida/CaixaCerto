package br.ufpb.caixacerto.goal;

import br.ufpb.caixacerto.user.User;
import br.ufpb.caixacerto.user.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/goals")
@RequiredArgsConstructor
public class GoalController {

    private final GoalService goalService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<GoalResponse>> list(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userService.getUserFromDetails(userDetails);
        List<Goal> goals = goalService.listAll(user);
        return ResponseEntity.ok(goals.stream().map(this::toResponse).toList());
    }

    @PostMapping
    public ResponseEntity<GoalResponse> create(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody GoalRequest request) {
        User user = userService.getUserFromDetails(userDetails);
        GoalService.GoalDTO dto = new GoalService.GoalDTO(
                request.name(), request.targetValueCents(), request.deadline(), request.objective());
        Goal goal = goalService.create(user, dto);
        return ResponseEntity.ok(toResponse(goal));
    }

    @PostMapping("/{id}/contribute")
    public ResponseEntity<GoalResponse> contribute(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Integer id,
            @RequestBody ContributeRequest request) {
        User user = userService.getUserFromDetails(userDetails);
        Goal goal = goalService.contribute(user, id, request.amountCents());
        return ResponseEntity.ok(toResponse(goal));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GoalResponse> update(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Integer id,
            @RequestBody GoalRequest request) {
        User user = userService.getUserFromDetails(userDetails);
        GoalService.GoalDTO dto = new GoalService.GoalDTO(
                request.name(), request.targetValueCents(), request.deadline(), request.objective());
        Goal goal = goalService.update(user, id, dto);
        return ResponseEntity.ok(toResponse(goal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Integer id) {
        User user = userService.getUserFromDetails(userDetails);
        goalService.delete(user, id);
        return ResponseEntity.noContent().build();
    }

    private GoalResponse toResponse(Goal g) {
        return new GoalResponse(
                g.getId(),
                g.getName(),
                g.getTargetValueCents(),
                g.getDeadline(),
                g.getObjective(),
                g.getContributedCents(),
                g.getProgressPercent(),
                g.getCreatedAt()
        );
    }

    public record GoalRequest(
            String name,
            long targetValueCents,
            java.time.LocalDate deadline,
            String objective
    ) {}

    public record ContributeRequest(long amountCents) {}

    public record GoalResponse(
            Integer id,
            String name,
            long targetValueCents,
            java.time.LocalDate deadline,
            String objective,
            long contributedCents,
            int progressPercent,
            java.time.LocalDateTime createdAt
    ) {}
}