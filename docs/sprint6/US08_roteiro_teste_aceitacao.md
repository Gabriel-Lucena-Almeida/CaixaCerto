# Roteiro de Teste de Aceitação — US08 (Metas/Objetivos)

**Projeto:** CaixaCerto  
**Sprint:** 6  
**User Story:** US08 — Criar meta com progresso %  
**Prioridade:** Importante | **Story Points:** 8  
**Responsáveis:** Gabriel Lucena, Yann Wagner  
**Data:** 10/12/2026

---

## 1. Objetivo

Validar que a US08 atende todos os Critérios de Aceitação (CA01–CA09) definidos no planejamento, através de testes automatizados (backend) e testes manuais (frontend + integração).

---

## 2. Critérios de Aceitação (Recapitulados do Planejamento)

| ID | Critério | Descrição Resumida |
|---|---|---|
| **CA01** | Criar meta válida | Meta salva com progresso 0% |
| **CA02** | Valor inválido (≤ 0) | Lança `BusinessRuleException` |
| **CA03** | Prazo no passado | Lança `BusinessRuleException` |
| **CA04** | Nome vazio/nulo | Lança `BusinessRuleException` |
| **CA05** | Listar metas do usuário | Ordenadas por prazo (mais próxima primeiro) |
| **CA06** | Atualizar progresso (aporte) | Progresso calculado corretamente |
| **CA07** | Progresso não passa de 100% | Teto em 100% |
| **CA08** | Editar meta | Recalcula progresso mantendo aporte |
| **CA09** | Excluir meta | Remove da listagem |

---

## 3. Testes Automatizados (Backend — TDD)

**Arquivo:** `backend/src/test/java/br/ufpb/caixacerto/goal/GoalServiceTest.java`  
**Total:** 17 testes (cobrem CA01–CA09 + edge cases)  
**Framework:** JUnit 5 + Mockito + AssertJ  
**Padrão:** TDD — testes escritos **antes** da implementação (fase RED → GREEN → REFACTOR)

| # | Método de Teste | CA Coberto | Cenário |
|---|---|---|---|
| 1 | `create_ValidGoal_ReturnsGoalDTOWithZeroProgress` | CA01 | Meta válida → progresso 0% |
| 2 | `create_ValueZero_ThrowsException` | CA02 | Valor = 0 → exception |
| 3 | `create_ValueNegative_ThrowsException` | CA02 | Valor < 0 → exception |
| 4 | `create_DeadlinePast_ThrowsException` | CA03 | Prazo ontem → exception |
| 5 | `create_DeadlineToday_ThrowsException` | CA03 | Prazo hoje → exception (futuro estrito) |
| 6 | `create_NameNull_ThrowsException` | CA04 | Nome null → exception |
| 7 | `create_NameEmpty_ThrowsException` | CA04 | Nome vazio → exception |
| 8 | `create_NameBlank_ThrowsException` | CA04 | Nome só espaços → exception |
| 9 | `listAll_ByUser_ReturnsOrderedByDeadlineAsc` | CA05 | Lista ordenada por prazo |
| 10 | `contribute_ValidAmount_UpdatesProgress` | CA06 | Aporte → progresso 30% |
| 11 | `contribute_ExceedsTarget_CapsAt100Percent` | CA07 | Aporte > alvo → teto 100% |
| 12 | `contribute_ZeroOrNegative_ThrowsException` | CA06/CA07 | Aporte ≤ 0 → exception |
| 13 | `contribute_GoalAlready100Percent_ThrowsException` | CA07 | Meta 100% → não permite novo aporte |
| 14 | `update_ValidChanges_RecalculatesProgress` | CA08 | Edita valor alvo → recalcula % |
| 15 | `update_NameOnly_KeepsProgress` | CA08 | Edita só nome → mantém aporte/progresso |
| 16 | `delete_ExistingGoal_RemovesFromList` | CA09 | Exclui → não aparece mais |
| 17 | `findByIdAndUser_OtherUser_ReturnsNull` | Isolamento | Usuário A não acessa meta do B |

**Execução:**
```bash
cd backend && ./mvnw test -Dtest=GoalServiceTest
# ou
mvn test -Dtest=GoalServiceTest
```
**Resultado esperado:** 17 testes passed, 0 failures.

---

## 4. Testes Manuais (Frontend + Integração)

**Pré-condição:** Backend rodando (`run.ps1` ou `docker-compose up`) + Frontend em `http://localhost:5173`

| # | Cenário | Passos | Resultado Esperado | Status |
|---|---|---|---|---|
| **MT01** | Acessar lista vazia | Login → clicar "Ver minhas metas" | Tela vazia + botão "Criar Meta" | ☐ |
| **MT02** | Criar meta válida | "Criar Meta" → preencher: "Curso React", 50000, +30 dias, "estudo" → Salvar | Meta aparece na lista com progresso 0% | ☐ |
| **MT03** | Aporte parcial | Clicar "Aportar" na meta → 15000 → Confirmar | Progresso = 30%, mostra "R$ 150,00 de R$ 500,00" | ☐ |
| **MT04** | Aporte que excede (teto 100%) | Aportar 40000 (total 55000 > 50000) | Progresso = 100%, aportado = 50000 | ☐ |
| **MT05** | Aporte em meta 100% | Tentar aportar em meta já 100% | Botão desabilitado / erro | ☐ |
| **MT06** | Editar meta (recalcula %) | Editar meta → valor alvo = 60000 → Salvar | Progresso recalcula: 50000/60000 = 83% | ☐ |
| **MT07** | Validação valor ≤ 0 | Criar meta com valor 0 | Toast/erro: "O valor da meta deve ser maior que zero" | ☐ |
| **MT08** | Validação prazo passado | Criar meta com prazo ontem | Toast/erro: "O prazo deve ser uma data futura" | ☐ |
| **MT09** | Validação nome vazio | Criar meta sem nome | Toast/erro: "O nome da meta é obrigatório" | ☐ |
| **MT10** | Excluir meta | Clicar lixeira → confirmar | Meta some da lista | ☐ |
| **MT11** | Ordenação por prazo | Criar 2 metas prazos diferentes | Lista: prazo mais próximo primeiro | ☐ |
| **MT12** | Isolamento por usuário | Logout → login outro usuário → /metas | Lista vazia (não vê metas do user anterior) | ☐ |
| **MT13** | Input BR (formatação) | Digitar "500" no valor → blur | Mostra "500,00" | ☐ |
| **MT14** | Input BR (parse centavos) | Digitar "1234,56" → salvar | Backend recebe 123456 centavos | ☐ |
| **MT15** | Navegação Home → Metas | HomePage → botão "Ver minhas metas" | Redireciona para /metas | ☐ |

---

## 5. Evidências de TDD (Processo)

### Fase RED — Testes escritos primeiro
```bash
# Commit onde testes foram criados (antes da implementação)
git log --oneline --all --grep="test" -- docs/sprint6/
# Ou verificar no GoalServiceTest: todos os @Test existiam antes do GoalService ter lógica
```

### Fase GREEN — Implementação mínima para passar
- `GoalService.create()` → validações + save
- `GoalService.contribute()` → cálculo progresso + teto 100%
- `GoalService.update()` → recálculo progresso
- `GoalService.delete()` → remove + verifica owner
- `GoalController` expõe endpoints

### Fase REFACTOR — Limpeza
- Extração de validações para métodos privados
- DTOs record imutáveis
- Comentários JavaDoc nos métodos públicos
- Remoção de código duplicado

---

## 6. Critérios de Passe (Definition of Done - Testes)

| Item | Critério | Evidência |
|---|---|---|
| ✅ | 17 testes automatizados passam | `mvn test` → 32/32 (15 Category + 17 Goal) |
| ✅ | 100% dos CAs cobertos por testes | Tabela seção 3 mapeia cada CA |
| ✅ | Testes isolados (Mockito) | Não dependem de BD externo |
| ✅ | Testes de edge cases incluídos | Valor 0, negativo, hoje, blank, 100% teto |
| ☐ | 15 testes manuais executados | Preencher coluna "Status" na seção 4 |
| ☐ | Zero bugs conhecidos | Confirmar após execução manual |

---

## 7. Como Executar Completo

```bash
# 1. Backend tests (automatizados)
cd backend && mvn test

# 2. Frontend build
cd frontend && npm run build

# 3. Integração manual (run-demo.bat ou docker-compose up)
#    Seguir roteiro seção 4 (MT01–MT15)

# 4. Registrar resultados na tabela seção 4
```

---

## 8. Aprovação

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Dev 1 (Testes) | Gabriel Lucena | _______________ | __/__/____ |
| Dev 2 (Testes) | Yann Wagner | _______________ | __/__/____ |
| Professor/PO | | _______________ | __/__/____ |

---

**Observação:** Este documento segue o mesmo padrão do `US06_roteiro_teste_aceitacao.md` da Sprint 5, adaptado para a US08.