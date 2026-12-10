package br.ufpb.caixacerto.goal;

import br.ufpb.caixacerto.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GoalRepository extends JpaRepository<Goal, Integer> {

    List<Goal> findByUserOrderByDeadlineAsc(User user);

    Optional<Goal> findByIdAndUser(Integer id, User user);
}