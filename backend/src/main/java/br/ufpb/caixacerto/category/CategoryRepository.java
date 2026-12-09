package br.ufpb.caixacerto.category;

import br.ufpb.caixacerto.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Integer> {

    List<Category> findByUserOrderByNameAsc(User user);

    Optional<Category> findByUserAndNameIgnoreCase(User user, String name);

    long countByUser(User user);
}
