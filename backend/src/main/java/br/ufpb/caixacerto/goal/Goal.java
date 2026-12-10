package br.ufpb.caixacerto.goal;

import br.ufpb.caixacerto.user.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** Meta/Objetivo do usuário (US08). */
@Entity
@Table(name = "goals")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "target_value_cents", nullable = false)
    private long targetValueCents;

    @Column(name = "deadline", nullable = false)
    private LocalDate deadline;

    @Column(name = "objective", length = 50)
    private String objective;

    @Column(name = "contributed_cents", nullable = false)
    private long contributedCents;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** Progresso em porcentagem (0-100), teto em 100%. */
    public int getProgressPercent() {
        if (targetValueCents <= 0) return 0;
        long pct = (contributedCents * 100L) / targetValueCents;
        return (int) Math.min(pct, 100);
    }
}