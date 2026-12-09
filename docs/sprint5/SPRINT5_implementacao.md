# Sprint 5 — Implementação (CaixaCerto)

**Tecnologias:** backend em Java 21 com Spring Boot 3, banco SQLite (migrações com Flyway) e login com JWT; frontend em React com TypeScript e Vite. Para rodar, siga o `README.md` da raiz (`run-demo.bat` ou `run.bat`) e abra o endereço do frontend.

As histórias US01 a US05 já estavam na base do aplicativo. A Sprint 5 implementou as quatro histórias escolhidas no planejamento: US13, US14, US06 e US07.

## O que foi feito em cada história

| História | O que o usuário vê | Backend | Frontend |
|---|---|---|---|
| **US13** custo de material | Ao registrar uma **entrada do negócio**, aparece o campo opcional "Custo do material deste atendimento". Ao salvar, o sistema cria também uma saída do negócio na categoria "Material". Em entrada pessoal ou em saída, o campo não aparece e o servidor recusa (erro 400). | `MovementService.create` (campo `materialCost`), `MovementRepository.sumAmountByCategoryNatureType` | `MovementFormPage` |
| **US14** quanto posso gastar | No resumo, um cartão "Quanto posso gastar este mês" (lucro real menos gastos pessoais). Se ficar negativo, o cartão muda de cor e avisa que o gasto passou do que o negócio rendeu. | `MovementService.getMonthSummary` (`podeGastar`) | `SummaryPage` |
| **US06** categorias | Além das categorias prontas, o usuário cria a sua ("Ou crie uma nova categoria", de 2 a 20 letras ou números, no máximo 10 por usuário). Nome repetido (sem diferenciar maiúsculas) reaproveita a categoria existente. O resumo mostra "Gastos por categoria". | pacote `category` (`CategoryService`, `CategoryController`, migração `V2__create_categories.sql`); `MovementRepository.sumAmountByCategory` | `MovementFormPage`, `SummaryPage` |
| **US07** mês específico | Nova tela `/historico` com mês anterior/próximo, seletor de mês, totais de entradas, saídas e saldo, e a lista da mais recente para a mais antiga. Mês inválido ou futuro volta para o mês atual. | `GET /api/movements/history?month=AAAA-MM` (`MovementService.getHistory`) | `HistoryPage` (nova), links em `HomePage` e `SummaryPage` |

Novos endpoints: `GET /api/categories`, `POST /api/categories` e `GET /api/movements/history`.

**Correção feita no caminho:** o resumo recebia o mês no formato `AAAA-MM` mas o backend esperava uma data completa. Agora o backend aceita os dois formatos.

## Roteiro de teste manual

Rodar o aplicativo com `run-demo.bat` (conta de demonstração) e conferir cada item. A coluna "Resultado" é para a equipe preencher.

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 1 | Registrar entrada do negócio de R$ 200,00 com material de R$ 30,00 | Duas movimentações: a entrada e uma saída "Material: ..." de R$ 30,00 | |
| 2 | Tentar material em saída ou em entrada pessoal | Campo não aparece; pela API retorna 400 | |
| 3 | Abrir o resumo | Aparece "Quanto posso gastar este mês" = lucro real − gastos pessoais | |
| 4 | Registrar gasto pessoal maior que o lucro real | Cartão muda de cor e mostra o aviso | |
| 5 | Criar categoria "Transporte" e registrar uma saída nela | Categoria aparece nas opções e em "Gastos por categoria" | |
| 6 | Criar "transporte" (minúsculas) | Reaproveita "Transporte", sem duplicar | |
| 7 | Criar categoria com `<script>` no nome | Recusada (erro de validação) | |
| 8 | Reiniciar o backend | A categoria criada continua disponível | |
| 9 | Abrir `/historico`, voltar um mês e ir para o próximo | Totais e lista mudam; "Próximo mês" desliga no mês atual | |
| 10 | Digitar mês futuro na URL (`/historico?mes=2099-01`) | Mostra o mês atual | |
| 11 | Descrição com HTML (`<b>x</b>`) | Aparece como texto, sem formatar | |

## Observações

- Parte do código foi feita com apoio de IA, como o enunciado permite, e deve ser revisada e testada pela equipe antes da entrega.
- Os pontos do Planning Poker são os mesmos do `BACKLOG.md`.

## Próximos passos (Sprint 6)

US08 (metas), US09 (contas a pagar com aviso) e US10 (gráfico por categoria), além dos casos de teste automatizados.
