package br.ufpb.caixacerto.category;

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
@RequestMapping("/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<String>> list(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userService.getUserFromDetails(userDetails);
        return ResponseEntity.ok(categoryService.listAll(user));
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> create(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> body) {
        User user = userService.getUserFromDetails(userDetails);
        String name = categoryService.create(user, body.get("name"));
        return ResponseEntity.ok(Map.of("name", name));
    }
}
