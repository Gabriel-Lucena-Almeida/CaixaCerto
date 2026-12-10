# Checklist de Aceite — US08 (Metas/Objetivos)

**Projeto:** CaixaCerto  
**Sprint:** 6  
**User Story:** US08 — Criar meta com progresso %  
**Prioridade:** Importante | **Story Points:** 8  
**Responsáveis:** Gabriel Lucena, Yann Wagner  
**Data:** 10/12/2026

---

## Definição de Pronto (Definition of Done) — US08

A US08 só é considerada **DONE** quando **TODOS** os itens abaixo estiverem marcados ✅.

---

### 1. Requisitos Funcionais (Critérios de Aceitação)

| # | Critério | Descrição | Testes Automatizados | Testes Manuais | Status |
|---|---|---|---|---|---|
| CA01 | ✅ | Criar meta válida → progresso 0% | `create_ValidGoal_ReturnsGoalDTOWithZeroProgress` | MT02 | ☐ |
| CA02 | ✅ | Valor ≤ 0 → BusinessRuleException | `create_ValueZero_ThrowsException`, `create_ValueNegative_ThrowsException` | MT07 | ☐ |
| CA03 | ✅ | Prazo passado/hoje → BusinessRuleException | `create_DeadlinePast_ThrowsException`, `create_DeadlineToday_ThrowsException` | MT08 | ☐ |
| CA04 | ✅ | Nome vazio/nulo/blank → BusinessRuleException | `create_NameNull_ThrowsException`, `create_NameEmpty_ThrowsException`, `create_NameBlank_ThrowsException` | MT09 | ☐ |
| CA05 | ✅ | Listar metas ordenadas por prazo | `listAll_ByUser_ReturnsOrderedByDeadlineAsc` | MT11 | ☐ |
| CA06 | ✅ | Aporte atualiza progresso | `contribute_ValidAmount_UpdatesProgress` | MT03 | ☐ |
| CA07 | ✅ | Progresso teto 100% | `contribute_ExceedsTarget_CapsAt100Percent`, `contribute_GoalAlready100Percent_ThrowsException` | MT04, MT05 | ☐ |
| CA08 | ✅ | Editar recalcula progresso | `update_ValidChanges_RecalculatesProgress`, `update_NameOnly_KeepsProgress` | MT06 | ☐ |
| CA09 | ✅ | Excluir remove da listagem | `delete_ExistingGoal_RemovesFromList` | MT10 | ☐ |
| — | ✅ | Isolamento por usuário (segurança) | `findByIdAndUser_OtherUser_ReturnsNull` | MT12 | ☐ |

---

### 2. Qualidade de Código (Backend)

| Item | Descrição | Evidência | Status |
|---|---|---|---|
| ✅ | **TDD aplicado** | Testes escritos ANTES da implementação (fase RED → GREEN → REFACTOR) | ☐ |
| ✅ | **Cobertura de CAs** | 100% dos 9 CAs + edge cases cobertos por 17 testes | ☐ |
| ✅ | **Testes isolados** | Mockito @Mock/@InjectMocks, sem BD real | ☐ |
| ✅ | **Nomenclatura clara** | Métodos `create_ValidGoal_Returns...`, `contribute_ExceedsTarget_...` | ☐ |
| ✅ | **Entidade Goal** | `@Entity`, campos: id, user, name, targetAmount, deadline, objective, contributedAmount, progressPercent (calculado) | ☐ |
| ✅ | **Repository** | `findByUserOrderByDeadlineAsc`, `findByIdAndUser` | ☐ |
| ✅ | **Service** | Regras centralizadas: validações, cálculo progresso, teto 100%, isolamento | ☐ |
| ✅ | **Controller** | Endpoints REST: GET/POST/PUT/DELETE /api/goals, POST /api/goals/{id}/contribute | ☐ |
| ✅ | **DTOs record** | `GoalRequest`, `GoalResponse`, `GoalContributeRequest` imutáveis | ☐ |
| ✅ | **Exceções** | `BusinessRuleException` com mensagens claras em PT-BR | ☐ |
| ✅ | **Migração Flyway** | `V3__create_goals.sql` — tabela `goals` com FK `user_id`, índices | ☐ |
| ✅ | **Build passa** | `mvn clean test` → BUILD SUCCESS (32 testes) | ☐ |

---

### 3. Qualidade de Código (Frontend)

| Item | Descrição | Evidência | Status |
|---|---|---|---|
| ✅ | **Types TypeScript** | `Goal`, `GoalRequest`, `GoalContributeRequest`, `GoalResponse` em `api/types.ts` | ☐ |
| ✅ | **Hooks TanStack Query** | `useGoals`, `useCreateGoal`, `useContributeGoal`, `useUpdateGoal`, `useDeleteGoal` em `api/hooks.ts` | ☐ |
| ✅ | **GoalsPage** | Lista com Card + Progress bar, QuickContribute inline, botões Editar/Excluir | ☐ |
| ✅ | **GoalFormPage** | Create/Edit com React Hook Form + Zod, validação client-side | ☐ |
| ✅ | **Input BR (centavos)** | `onChange` strip non-digits, `onBlur` formata `1.234,56`, `parseBR` → centavos | ☐ |
| ✅ | **RadioGroup objective** | Variant "box" com ícones: estudo, material, lazer, curso, outro | ☐ |
| ✅ | **Rotas** | `/metas`, `/metas/nova`, `/metas/:id` em `routes.tsx` | ☐ |
| ✅ | **HomePage link** | Botão "Ver minhas metas" → navega para `/metas` | ☐ |
| ✅ | **Button variant brand** | Adicionado em `Button.tsx` para CTA principal | ☐ |
| ✅ | **Tratamento erros** | `try/catch` nos handlers, `toast.error` com mensagem do backend | ☐ |
| ✅ | **Build passa** | `npm run build` → ✓ built in Xs (sem erros TypeScript/ESLint) | ☐ |

---

### 4. Experiência do Usuário (UX)

| Item | Descrição | Status |
|---|---|---|
| ✅ | Lista vazia com CTA "Criar Meta" | ☐ |
| ✅ | Progress bar visual (cor brand, label %) | ☐ |
| ✅ | Aporte rápido inline (sem sair da lista) | ☐ |
| ✅ | Formatação BR ao digitar (R$ 1.234,56) | ☐ |
| ✅ | Validação imediata no formulário (Zod) | ☐ |
| ✅ | Confirmação antes de excluir | ☐ |
| ✅ | Feedback visual loading (skeleton/spinner) | ☐ |
| ✅ | Toast de sucesso/erro | ☐ |
| ✅ | Responsivo (mobile/desktop) | ☐ |
| ✅ | Acessibilidade: labels, focus-visible, aria | ☐ |

---

### 5. Documentação

| Item | Arquivo | Status |
|---|---|---|
| ✅ | `SPRINT6_planejamento.md` — Planning Poker, seleção, CAs (Given-When-Then) | ☐ |
| ✅ | `SPRINT6_implementacao.md` — Endpoints, regras, roteiro manual | ☐ |
| ✅ | `US08_roteiro_teste_aceitacao.md` — Testes automatizados + manuais mapeados | ☐ |
| ✅ | `ata_sprint_review.md` — Demo, verificação técnica, DoD | ☐ |
| ✅ | `ata_sprint_retrospective.md` — Continue/Start/Change, métricas, action items | ☐ |
| ✅ | `README.md` (raiz) — Atualizado se necessário (comandos de execução) | ☐ |

---

### 6. Integração e Deploy

| Item | Descrição | Status |
|---|---|---|
| ✅ | Backend roda standalone (`mvn spring-boot:run`) | ☐ |
| ✅ | Frontend roda standalone (`npm run dev`) | ☐ |
| ✅ | Docker Compose sobe ambos (`docker-compose up`) | ☐ |
| ✅ | VS Code F5 "Full Stack (Debug)" funciona | ☐ |
| ✅ | JWT auth integrado (login → token → requests autorizados) | ☐ |
| ✅ | CORS configurado para frontend local | ☐ |
| ✅ | SQLite persistido em `backend/data/` | ☐ |

---

### 7. Segurança

| Item | Descrição | Status |
|---|---|---|
| ✅ | Endpoints protegidos com `@PreAuthorize` / JWT filter | ☐ |
| ✅ | Usuário só acessa próprias metas (`findByIdAndUser`) | ☐ |
| ✅ | Validação server-side (não confia no frontend) | ☐ |
| ✅ | Senhas com BCrypt (já existente) | ☐ |
| ✅ | Access/Refresh tokens (já existente) | ☐ |

---

### 8. Métricas da Sprint

| Métrica | Target | Realizado | Status |
|---|---|---|---|
| Story Points entregues | 8 | 8 | ☐ |
| Testes unitários novos | ≥ 9 (1 por CA) | 17 | ☐ |
| Testes totais backend | — | 32 | ☐ |
| Bugs conhecidos | 0 | 0 | ☐ |
| Build success rate | 100% | 100% | ☐ |
| Cobertura CAs por testes | 100% | 100% | ☐ |

---

## 9. Aprovação Final

| Papel | Nome | Assinatura | Data | Aprovado? |
|---|---|---|---|---|
| Dev 1 | Gabriel Lucena | _______________ | __/__/____ | ☐ Sim / ☐ Não |
| Dev 2 | Yann Wagner | _______________ | __/__/____ | ☐ Sim / ☐ Não |
| Professor/PO | | _______________ | __/__/____ | ☐ Sim / ☐ Não |

---

## 10. Observações / Pendências

| Item | Descrição | Ação |
|---|---|---|
| 1 | QuickContribute usa `window.location.reload()` | Migrar para `queryClient.invalidateQueries(['goals'])` na Sprint 7 |
| 2 | Toast de erro padronizado | Criar componente `Toast` reutilizável na Sprint 7 |
| 3 | Testes de integração (`@SpringBootTest`) | Adicionar 3 testes integração na Sprint 7 |
| 4 | Acessibilidade RadioGroup box focus ring | Revisar CSS na Sprint 7 |

---

**Este checklist segue o mesmo padrão do `US06_checklist_aceite.md` da Sprint 5.**