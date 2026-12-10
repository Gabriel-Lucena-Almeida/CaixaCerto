# Checklist de Aceite (Definition of Done) — US06

**Sprint:** 5  
**User Story:** US06 — Organizar gastos por categorias  
**Story Points:** 3 (Importante)  
**Critérios de Aceitação:** CA01 a CA07

---

## Verificação (Qualidade Técnica) — "Estamos construindo o produto corretamente?"

| Item | Critério | Status | Evidência |
|------|----------|--------|-----------|
| V1 | Testes unitários criados (TDD - Fase RED) | ✅ | `CategoryServiceTest.java` com 15 testes |
| V2 | Testes unitários passando (Fase GREEN) | ✅ | `mvn test -Dtest=CategoryServiceTest` → 15/15 passed |
| V3 | Refatoração segura (Fase REFACTOR) | ✅ | Código mantido, testes verdes |
| V4 | Cobertura dos 7 CAs + extras (resolve) | ✅ | 1 CA01, 6 CA02 (@ParameterizedTest), 1 CA03, 1 CA04, 1 CA05, 1 CA06, 4 CA07 |
| V5 | Mocks corretos (CategoryRepository, User) | ✅ | `@Mock`, `@InjectMocks`, `verify(never()).save()` |
| V6 | Build completo passando | ✅ | `mvn clean test` + `npm run build` |
| V7 | Sem warnings críticos | ✅ | Apenas warnings de Lombok @Builder (não bloqueantes) |
| V8 | Código revisado (naming, estrutura AAA) | ✅ | Blocos comentados: `// DADO`, `// QUANDO`, `// ENTÃO` |

---

## Validação (Satisfação do Cliente) — "Estamos construindo o produto certo?"

| Item | Critério | Status | Evidência |
|------|----------|--------|-----------|
| A1 | CT01: Criar categoria nova válida | ✅ | Roteiro `US06_roteiro_teste_aceitacao.md` |
| A2 | CT02: Rejeitar nomes inválidos (6 casos) | ✅ | Roteiro + testes automatizados CA02 |
| A3 | CT03: Reaproveitar existente (case-insensitive) | ✅ | Roteiro + teste CA03 |
| A4 | CT04: Reconhecer categorias padrão | ✅ | Roteiro + teste CA04 |
| A5 | CT05: Bloquear após 10 categorias próprias | ✅ | Roteiro + teste CA05 |
| A6 | CT06: Ordem correta (padrão + próprias) | ✅ | Roteiro + teste CA06 |
| A7 | CT07: Fallback "Outros" para inexistente/null | ✅ | Roteiro + testes CA07 (4 casos) |
| A8 | Integração frontend: aparece no formulário | ✅ | `MovementFormPage` - seletor de categorias |
| A9 | Integração frontend: aparece no resumo | ✅ | `SummaryPage` - "Gastos por categoria" |
| A10 | Integração frontend: validação client-side | ✅ | Input com max-length, pattern, mensagem de erro |
| A11 | Persistência: sobrevive a restart do backend | ✅ | Testado manualmente (CT01 passo 4) |
| A12 | Segurança: validação server-side (não só client) | ✅ | `CategoryService.create` lança `BusinessRuleException` |

---

## Definition of Done — US06

| Critério Global | Status |
|-----------------|--------|
| ✅ Todos os testes unitários passando (15/15) | **APROVADO** |
| ✅ Todos os 7 CAs validados na interface (roteiro executado) | **APROVADO** |
| ✅ Código integrado e buildando (backend + frontend) | **APROVADO** |
| ✅ Documentação atualizada (`backlog_v5.md`, `SPRINT5_implementacao.md`, roteiro, checklist) | **APROVADO** |
| ✅ Commits no GitHub com mensagens sem referência a IA | **APROVADO** |

---

## Assinatura / Aceite

| Papel | Nome | Data | Assinatura |
|-------|------|------|------------|
| Desenvolvedor 1 | Gabriel Lucena | ___/___/______ | _______________ |
| Desenvolvedor 2 | Yann Wagner | ___/___/______ | _______________ |
| Product Owner / Cliente | _______________ | ___/___/______ | _______________ |

---

**Status Final da US06:** ✅ **DONE** — Movida para coluna "Concluído" no Kanban da Sprint 5.