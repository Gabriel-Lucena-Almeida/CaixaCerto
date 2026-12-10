# Sprint 6 — Planejamento (CaixaCerto)

**Equipe:** Gabriel Lucena e Yann Wagner  
**Duração:** 7 dias  
**Capacidade estimada:** ~8 Story Points (60% da Sprint 5 de 12 dias = 13 SP)

---

## 1. Planning Poker — Revisão das USs Restantes

| ID | User Story | Prioridade | Story Points |
|----|------------|------------|--------------|
| US08 | Criar meta (nome, valor, prazo, objetivo + progresso %) | **Importante** | 8 |
| US09 | Cadastrar contas a pagar (vencimento + aviso 1 dia antes) | **Importante** | 8 |
| US10 | Gráfico de gastos por categoria no mês | **Desejável** | 5 |

---

## 2. Seleção para Sprint 6 (7 dias / ~8 SP)

| ID | User Story | Prioridade | SP | Decisão |
|----|------------|------------|----|---------|
| **US08** | **Criar meta com progresso %** | **Importante** | **8** | ✅ **Selecionada** |
| US09 | Contas a pagar com notificação | Importante | 8 | Próxima sprint |
| US10 | Gráfico por categoria | Desejável | 5 | Próxima sprint |
| **Total** | | | **8** | **Dentro da capacidade (~8 SP)** |

### Justificativa
- **US08 (8 SP)** é prioridade **Importante** (vs US10 que é Desejável)
- Capacidade de 7 dias ≈ 8 SP permite US08 sozinha com folga para imprevistos
- US08 aproveita a base existente (usuário, autenticação, estrutura de entidades)
- US09 e US10 ficam para Sprint 7 (7 dias + testes finais)

---

## 3. Critérios de Aceitação da US08 (Given-When-Then)

**US08:** Como autônoma, eu quero criar uma meta com nome, valor, prazo e objetivo (ex: comprar material ou fazer um curso), para que eu junte dinheiro para algo importante e acompanhe o progresso.

### CA01 — Criar meta válida
- **Dado** um usuário autenticado
- **Quando** cria meta com nome "Curso", valor 50000 (R$ 500,00), prazo "2025-12-31", objetivo "estudo"
- **Então** a meta é salva e devolvida com progresso 0%

### CA02 — Valor inválido (≤ 0)
- **Dado** um usuário autenticado
- **Quando** tenta criar meta com valor 0 ou negativo
- **Então** lança `BusinessRuleException` "O valor da meta deve ser maior que zero" e não salva

### CA03 — Prazo no passado
- **Dado** um usuário autenticado
- **Quando** tenta criar meta com prazo anterior à data atual
- **Então** lança `BusinessRuleException` "O prazo deve ser uma data futura" e não salva

### CA04 — Nome vazio/nulo
- **Dado** um usuário autenticado
- **Quando** tenta criar meta com nome nulo, vazio ou só espaços
- **Então** lança `BusinessRuleException` "O nome da meta é obrigatório" e não salva

### CA05 — Listar metas do usuário
- **Dado** um usuário com 2 metas criadas
- **Quando** lista as metas
- **Então** retorna as 2 metas ordenadas por prazo (mais próxima primeiro)

### CA06 — Atualizar progresso da meta (aporte)
- **Dado** uma meta de R$ 500,00 com R$ 0 aportado
- **Quando** faz aporte de R$ 150,00
- **Então** progresso atualiza para 30% e valor aportado = 15000

### CA07 — Progresso não passa de 100%
- **Dado** uma meta de R$ 500,00 com R$ 450,00 aportado
- **Quando** faz aporte de R$ 100,00
- **Então** progresso fica 100% (teto) e valor aportado = 50000

### CA08 — Editar meta (nome, valor, prazo, objetivo)
- **Dado** uma meta existente
- **Quando** edita o nome para "Novo Curso" e valor para 60000
- **Então** meta é atualizada e progresso recalculado (ex: 15000/60000 = 25%)

### CA09 — Excluir meta
- **Dado** uma meta existente
- **Quando** exclui a meta
- **Então** meta é removida e não aparece mais na listagem

---

## 4. Próximas Sprints

| Sprint | Duração | Capacidade | USs Candidatas | Total SP |
|--------|---------|------------|----------------|----------|
| Sprint 7 | 7 dias | ~8 SP | US09 (8) + testes/ajustes | 8 |
| Sprint 8 (final) | — | — | US10 (5) + consolidação versão parcial | 5–8 |

---

## 5. Implementação (TDD)

Backend: Java 21 + Spring Boot 3  
Frontend: React + TypeScript + Vite  
Novos pacotes: `goal` (Meta/Objetivo)  
Endpoints: `GET/POST/PUT/DELETE /api/goals`, `POST /api/goals/{id}/contribute`

Detalhes técnicos em `SPRINT6_implementacao.md` (a criar após implementar).