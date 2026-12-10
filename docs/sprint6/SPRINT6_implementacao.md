# Sprint 6 — Implementação (CaixaCerto)

**Tecnologias:** backend em Java 21 com Spring Boot 3, banco SQLite (migrações com Flyway) e autenticação com JWT; frontend em React com TypeScript e Vite. Para executar, siga o `README.md` na raiz do projeto (`run-demo.bat` ou `run.bat`) e acesse o endereço do frontend.

Nesta Sprint 6 foi implementada a **US08** (Metas/Objetivos).

---

## O que foi implementado

| História | Comportamento na interface | Backend | Frontend |
|---|---|---|---|
| **US08** (Metas com progresso %) | Tela `/metas` lista metas do usuário com barra de progresso, permite criar/editar/excluir metas, aportar valores e acompanhar % de conclusão. Cada meta tem nome, valor alvo (centavos), prazo, objetivo (estudo/material/lazer/curso/outro) e progresso automático. | pacote `goal` (`Goal`, `GoalRepository`, `GoalService`, `GoalController`, migração `V3__create_goals.sql`); endpoints `GET/POST/PUT/DELETE /api/goals` e `POST /api/goals/{id}/contribute` | `GoalsPage` (listagem + aporte rápido), `GoalFormPage` (criar/editar), rotas em `routes.tsx`, link na `HomePage` |

### Endpoints adicionados/atualizados

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/goals` | Lista metas do usuário ordenadas por prazo (mais próxima primeiro) |
| POST | `/api/goals` | Cria meta (valida nome, valor > 0, prazo futuro) |
| POST | `/api/goals/{id}/contribute` | Aporta valor na meta (atualiza progresso, teto 100%) |
| PUT | `/api/goals/{id}` | Atualiza meta (recalcula progresso mantendo aporte) |
| DELETE | `/api/goals/{id}` | Exclui meta do usuário |

---

## Regras de negócio (US08)

| Regra | Descrição |
|---|---|
| **Nome** | Obrigatório, máx. 100 caracteres |
| **Valor alvo** | Deve ser > 0 (em centavos) |
| **Prazo** | Deve ser data futura (não pode ser hoje ou passado) |
| **Objetivo** | Opcional: estudo, material, lazer, curso, outro |
| **Progresso** | Calculado automaticamente: `(aportado / alvo) * 100`, teto em 100% |
| **Aporte** | Valor deve ser > 0; soma ao já aportado; não passa do alvo |
| **Edição** | Ao mudar valor alvo, progresso recalcula mantendo o já aportado (teto no novo alvo) |
| **Isolamento** | Usuário só vê/edita/aporta em suas próprias metas (404 se tentar acessar de outro) |

---

## Roteiro de teste manual

Executar com `run-demo.bat` (conta de demonstração) e registrar o resultado de cada passo.

| # | Passo | Comportamento esperado | Resultado |
|---|---|---|---|
| 1 | Acessar `/metas` vazio | Mostra estado vazio com botão "Criar Meta" | |
| 2 | Criar meta "Curso React" - R$ 500,00 - 30 dias - objetivo "estudo" | Meta aparece na lista com progresso 0% | |
| 3 | Aportar R$ 150,00 na meta | Progresso atualiza para 30%, mostra "R$ 150,00 de R$ 500,00" | |
| 4 | Aportar R$ 400,00 (total seria 550 > 500) | Progresso fica 100%, aportado = R$ 500,00 (teto) | |
| 5 | Tentar aportar em meta 100% | Botão desabilitado / erro | |
| 6 | Editar meta: mudar valor para R$ 600,00 | Progresso recalcula: 500/600 = 83% | |
| 7 | Tentar criar meta com valor 0 | Erro: "O valor da meta deve ser maior que zero" | |
| 8 | Tentar criar meta com prazo ontem | Erro: "O prazo deve ser uma data futura" | |
| 9 | Tentar criar meta sem nome | Erro: "O nome da meta é obrigatório" | |
| 10 | Excluir meta | Meta some da lista, não aparece mais | |
| 11 | Criar 2 metas com prazos diferentes | Lista ordenada por prazo (mais próxima primeiro) | |
| 12 | Acessar `/metas` logado com outro usuário | Lista vazia (isolamento por usuário) | |

---

## Próximos passos

Seguir nas próximas sprints com **US09** (Contas a pagar com notificação) e **US10** (Gráfico por categoria), além de ampliar os testes e consolidar a versão parcial do sistema até o fim do semestre.