package br.ufpb.caixacerto.movement;

import br.ufpb.caixacerto.common.enums.MovementNature;
import br.ufpb.caixacerto.common.enums.MovementType;
import br.ufpb.caixacerto.common.exception.BusinessRuleException;
import br.ufpb.caixacerto.user.User;
import br.ufpb.caixacerto.user.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeParseException;
import java.util.List;

@RestController
@RequestMapping("/movements")
@RequiredArgsConstructor
@Slf4j
public class MovementController {

    private final MovementService movementService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<MovementDTOs.Response> create(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody MovementDTOs.CreateRequest request,
            BindingResult bindingResult) {

        if (bindingResult.hasErrors()) {
            String field = bindingResult.getFieldErrors().get(0).getField();
            String message = bindingResult.getFieldErrors().get(0).getDefaultMessage();
            throw new BusinessRuleException(message, field);
        }

        User user = userService.getUserFromDetails(userDetails);
        MovementDTOs.Response response = movementService.create(user, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<MovementDTOs.PageResponse> list(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(name = "startDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(name = "endDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(name = "type", required = false) String type,
            @RequestParam(name = "nature", required = false) String nature,
            @RequestParam(name = "category", required = false) String category,
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "20") int size) {

        User user = userService.getUserFromDetails(userDetails);

        MovementType mType = type != null ? MovementType.valueOf(type.toUpperCase()) : null;
        MovementNature mNature = nature != null ? MovementNature.valueOf(nature.toUpperCase()) : null;

        MovementDTOs.PageResponse response;
        if (startDate != null && endDate != null) {
            response = movementService.list(user, MovementDTOs.FilterRequest.builder()
                    .startDate(startDate)
                    .endDate(endDate)
                    .page(page)
                    .size(size)
                    .build());
        } else if (mType != null && mNature != null) {
            List<MovementDTOs.Response> movements = movementService.list(user, MovementDTOs.FilterRequest.builder()
                    .type(mType)
                    .nature(mNature)
                    .page(page)
                    .size(size)
                    .build()).getContent();
            response = MovementDTOs.PageResponse.builder()
                    .content(movements)
                    .page(page)
                    .size(size)
                    .totalElements((long) movements.size())
                    .totalPages(1)
                    .first(true)
                    .last(true)
                    .build();
        } else if (mType != null) {
            List<MovementDTOs.Response> movements = movementService.list(user, MovementDTOs.FilterRequest.builder()
                    .type(mType)
                    .page(page)
                    .size(size)
                    .build()).getContent();
            response = MovementDTOs.PageResponse.builder()
                    .content(movements)
                    .page(page)
                    .size(size)
                    .totalElements((long) movements.size())
                    .totalPages(1)
                    .first(true)
                    .last(true)
                    .build();
        } else {
            response = movementService.list(user, MovementDTOs.FilterRequest.builder()
                    .page(page)
                    .size(size)
                    .build());
        }

        return ResponseEntity.ok(response);
    }

    @GetMapping("/recent")
    public ResponseEntity<List<MovementDTOs.Response>> getRecent(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(name = "type") String type) {

        User user = userService.getUserFromDetails(userDetails);
        MovementType mType = MovementType.valueOf(type.toUpperCase());
        List<MovementDTOs.Response> movements = movementService.listLastThree(user, mType);
        return ResponseEntity.ok(movements);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MovementDTOs.Response> getById(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {

        User user = userService.getUserFromDetails(userDetails);
        MovementDTOs.Response response = movementService.getById(user, id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MovementDTOs.Response> update(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody MovementDTOs.UpdateRequest request,
            BindingResult bindingResult) {

        if (bindingResult.hasErrors()) {
            String field = bindingResult.getFieldErrors().get(0).getField();
            String message = bindingResult.getFieldErrors().get(0).getDefaultMessage();
            throw new BusinessRuleException(message, field);
        }

        User user = userService.getUserFromDetails(userDetails);
        MovementDTOs.Response response = movementService.update(user, id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {

        User user = userService.getUserFromDetails(userDetails);
        movementService.delete(user, id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/summary")
    public ResponseEntity<SummaryDTOs.Response> getMonthSummary(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(name = "month", required = false) String month) {

        User user = userService.getUserFromDetails(userDetails);
        YearMonth ym = parseMonth(month);
        SummaryDTOs.Response summary = movementService.getMonthSummary(user, ym);
        return ResponseEntity.ok(summary);
    }

    // US07: movimentações de um mês específico (mês inválido ou futuro volta para o mês atual)
    @GetMapping("/history")
    public ResponseEntity<MovementDTOs.HistoryResponse> getHistory(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(name = "month", required = false) String month) {

        User user = userService.getUserFromDetails(userDetails);
        YearMonth ym;
        try {
            ym = parseMonth(month);
        } catch (BusinessRuleException e) {
            ym = YearMonth.now();
        }
        if (ym.isAfter(YearMonth.now()) || ym.getYear() < 2000) {
            ym = YearMonth.now();
        }
        return ResponseEntity.ok(movementService.getHistory(user, ym));
    }

    /** Aceita "2026-11" ou uma data completa "2026-11-15". Sem valor, usa o mês atual. */
    private YearMonth parseMonth(String month) {
        if (month == null || month.isBlank()) {
            return YearMonth.now();
        }
        try {
            return YearMonth.parse(month.trim());
        } catch (DateTimeParseException e) {
            try {
                return YearMonth.from(LocalDate.parse(month.trim()));
            } catch (DateTimeParseException e2) {
                throw new BusinessRuleException("Mês inválido. Use o formato AAAA-MM.", "month");
            }
        }
    }
}