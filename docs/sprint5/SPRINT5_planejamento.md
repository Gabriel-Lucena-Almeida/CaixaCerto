# Sprint 5 — Planejamento (CaixaCerto)

**Equipe:** Gabriel Lucena e Yann Wagner
**Duração:** 12 dias
**Capacidade:** 13 story points

## 1. Como estimamos (Planning Poker)

Cada um escolheu, sem mostrar, uma carta da sequência de Fibonacci (1, 2, 3, 5, 8, 13) para cada User Story. Depois mostramos as cartas ao mesmo tempo. Quando os valores diferiam, quem deu o maior e quem deu o menor explicava o motivo, e votávamos de novo até chegar a um valor. As estimativas finais estão em `BACKLOG.md`.

## 2. User Stories escolhidas para a Sprint 5

| ID | User Story | Prioridade | Story Points |
|---|---|---|---|
| US13 | Registrar o custo de material de cada atendimento | Importante | 3 |
| US14 | Ver quanto posso gastar sem prejudicar o negócio | Importante | 3 |
| US06 | Organizar os gastos por categorias | Importante | 3 |
| US07 | Ver as movimentações de um mês específico | Importante | 3 |
| **Total** | | | **12** |

## 3. Por que estas histórias

- **Prioridade:** as histórias Essenciais (US01a a US05) já estavam na base do aplicativo, criada antes da Sprint 5. Por isso seguimos a ordem do backlog e pegamos as próximas de maior prioridade que ainda não existiam: US13, US14, US06 e US07, todas Importantes.
- **Dependência:** as quatro usam o que já existe (movimentações, negócio/pessoal e resumo do mês), então podem ser feitas em cima da base sem refazer nada.
- **Capacidade:** a soma dá 12 pontos, dentro do limite de 13, o que deixa uma folga pequena para imprevistos nos 12 dias. Esse limite considera as provas e os trabalhos de outras disciplinas e o fato de a equipe ter só duas pessoas.
- **Histórias grandes:** US08 (8 pontos) e US09 (13 pontos) ficam de fora porque sozinhas consumiriam quase toda a capacidade.

## 4. O que fica para a Sprint 6

- US08 (metas) e US09 (contas a pagar com aviso), possivelmente quebradas em partes menores.
- US10 (gráfico por categoria), Desejável, que aproveita a soma por categoria feita na US06.
- Casos de teste automatizados das histórias já implementadas.

## 5. Implementação

O projeto usa Spring Boot (backend em Java) e React (frontend). O código fica no repositório e roda em localhost. Detalhes em `SPRINT5_implementacao.md`.
