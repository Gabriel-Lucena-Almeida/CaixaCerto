# Ata da Sprint Review — Sprint 6

**Projeto:** CaixaCerto  
**Equipe:** Gabriel Lucena e Yann Wagner  
**Data:** 10/12/2026  
**Duração da Sprint:** 7 dias (04/12 a 10/12/2026)  
**Sprint Goal:** Implementar US08 (Metas/Objetivos com progresso %)

---

## 1. User Stories da Sprint

| ID | User Story | Prioridade | Story Points | Status |
|---|---|---|---|---|
| US08 | Como autônoma, eu quero criar uma meta com nome, valor, prazo e objetivo (ex: comprar material ou fazer um curso), para que eu junte dinheiro para algo importante e acompanhe o progresso. | Importante | 8 | ✅ **Concluída** |

**Total planejado:** 8 SP  
**Total entregue:** 8 SP  
**Velocity da Sprint:** 8 SP

---

## 2. Demonstração das Funcionalidades (Validação com Cliente/PO)

### CT01 — Criar meta válida (CA01)
- **Passos:** Acessar `/metas` → "Criar Meta" → Preencher: "Curso React", R$ 500,00, prazo 30 dias, objetivo "estudo" → Salvar
- **Resultado:** Meta aparece na lista com progresso 0%, barra de progresso vazia
- **Status:** ✅ Aprovado

### CT02 — Valor inválido ≤ 0 (CA02)
- **Passos:** Tentar criar meta com valor "0,00" ou "-10,00"
- **Resultado:** Erro "O valor da meta deve ser maior que zero", meta não salva
- **Status:** ✅ Aprovado

### CT03 — Prazo no passado (CA03)
- **Passos:** Tentar criar meta com prazo de ontem
- **Resultado:** Erro "O prazo deve ser uma data futura", meta não salva
- **Status:** ✅ Aprovado

### CT04 — Nome vazio/nulo (CA04)
- **Passos:** Tentar criar meta sem preencher nome
- **Resultado:** Erro "O nome da meta é obrigatório", meta não salva
- **Status:** ✅ Aprovado

### CT05 — Listar metas ordenadas por prazo (CA05)
- **Passos:** Criar meta A (prazo 10 dias) e meta B (prazo 5 dias)
- **Resultado:** Lista mostra meta B primeiro (prazo mais próximo)
- **Status:** ✅ Aprovado

### CT06 — Aportar na meta (CA06)
- **Passos:** Meta R$ 500,00 → Aportar R$ 150,00
- **Resultado:** Progresso = 30%, mostra "R$ 150,00 de R$ 500,00"
- **Status:** ✅ Aprovado

### CT07 — Progresso teto 100% (CA07)
- **Passos:** Meta R$ 500,00 com R$ 450,00 aportado → Aportar R$ 100,00
- **Resultado:** Progresso = 100%, aportado = R$ 500,00 (não passa do alvo)
- **Status:** ✅ Aprovado

### CT08 — Editar meta (CA08)
- **Passos:** Editar meta R$ 500,00 (com R$ 150 aportado) → Mudar valor para R$ 600,00
- **Resultado:** Valor atualizado, progresso recalculado = 25% (150/600)
- **Status:** ✅ Aprovado

### CT09 — Excluir meta (CA09)
- **Passos:** Clicar em "Excluir" → Confirmar
- **Resultado:** Meta removida, lista atualizada
- **Status:** ✅ Aprovado

---

## 3. Verificação Técnica (Qualidade de Código)

| Critério | Status | Evidência |
|---|---|---|
| Testes unitários (TDD) | ✅ | 17 testes em `GoalServiceTest` passando (CA01-CA09 + 2 extras) |
| Testes anteriores não quebrados | ✅ | 15 testes `CategoryServiceTest` + 32 total passando |
| Build backend (`mvn clean test`) | ✅ | BUILD SUCCESS |
| Build frontend (`npm run build`) | ✅ | ✓ built in 4.75s |
| Validação server-side | ✅ | `BusinessRuleException` nos CAs 02, 03, 04 |
| Isolamento por usuário | ✅ | `ResourceNotFoundException` ao acessar meta de outro |
| Migração Flyway | ✅ | `V3__create_goals.sql` aplicada automaticamente |

---

## 4. Definição de Pronto (Definition of Done) — US08

| Item | Status |
|---|---|
| ✅ Critérios de aceitação (CA01-CA09) validados na interface | **APROVADO** |
| ✅ Testes unitários automatizados cobrindo todos os CAs (17 testes) | **APROVADO** |
| ✅ Código integrado (backend + frontend) e buildando | **APROVADO** |
| ✅ Documentação atualizada (`SPRINT6_planejamento.md`, `SPRINT6_implementacao.md`, roteiro, checklist) | **APROVADO** |
| ✅ Commits no GitHub com mensagens sem referência a IA | **APROVADO** |

---

## 5. Próximos Passos (Sprint 7)

| US | Descrição | SP | Prioridade |
|---|---|---|---|
| US09 | Cadastrar contas a pagar com data de vencimento e receber aviso 1 dia antes | 8 | Importante |
| US10 | Gráfico de gastos por categoria no mês | 5 | Desejável |
| — | Ampliar cobertura de testes (frontend + integração) | — | — |
| — | Consolidação da versão parcial do sistema | — | — |

---

## 6. Assinaturas

| Papel | Nome | Assinatura |
|---|---|---|
| Desenvolvedor 1 | Gabriel Lucena | _______________ |
| Desenvolvedor 2 | Yann Wagner | _______________ |
| Product Owner / Cliente | _______________ | _______________ |

---

**Status Final da Sprint 6:** ✅ **CONCLUÍDA** — US08 entregue e aceita. Próxima sprint inicia em 11/12/2026.