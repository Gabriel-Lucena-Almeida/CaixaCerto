# Sprint 5 — Planejamento (CaixaCerto)

Equipe: Gabriel Lucena e Yann Wagner  
Duração: 12 dias  
Capacidade: 13 story points

## 1. Planning Poker

Cada um escolheu, sem mostrar antes, uma carta da sequência de Fibonacci (1, 2, 3, 5, 8, 13) para cada User Story e revelamos juntos. Quando houve diferença, discutimos o motivo das maiores e menores estimativas e repetimos a votação até fechar um valor comum. Os valores finais estão em `backlog_v5.md`.

## 2. User Stories escolhidas para a Sprint 5

| ID | User Story | Prioridade | Story Points |
|---|---|---|---|
| US13 | Registrar o custo de material de cada atendimento | Importante | 3 |
| US14 | Ver quanto posso gastar sem prejudicar o negócio | Importante | 3 |
| US06 | Organizar os gastos por categorias | Importante | 3 |
| US07 | Ver as movimentações de um mês específico | Importante | 3 |
| Total | | | 12 |

## 3. Critérios da escolha

- Prioridade: as histórias Essenciais (US01a a US05) já estavam na base do sistema antes da Sprint 5. Pegamos as próximas de maior prioridade ainda não implementadas: US13, US14, US06 e US07, todas Importantes.
- Dependências e base existente: essas quatro histórias aproveitam a estrutura já criada (movimentações, divisão negócio/pessoal e resumo mensal) sem exigir retrabalho na base.
- Capacidade do time: a soma ficou em 12 SP, dentro do limite de 13 SP para os 12 dias, considerando que somos duas pessoas e temos provas e entregas de outras disciplinas no período.
- Histórias maiores: US08 (8 SP) e US09 (8 SP) não entraram agora para não comprometer o fechamento das entregas menores dentro da sprint.

## 4. Próximas sprints

- US08 (metas), US09 (contas a pagar com notificação) e US10 (gráfico por categoria).
- Criação de casos de teste e evolução da versão parcial do sistema até o fim do semestre.

## 5. Implementação

Backend em Java 21 com Spring Boot 3 e frontend em React com TypeScript e Vite, rodando localmente conforme o `README.md`. Detalhes em `SPRINT5_implementacao.md`.