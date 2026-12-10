# Sprint 5 — Implementação (CaixaCerto)

Tecnologias: backend em Java 21 com Spring Boot 3, banco SQLite (migrações com Flyway) e autenticação com JWT; frontend em React com TypeScript e Vite. Para executar, siga o `README.md` na raiz do projeto (`run-demo.bat` ou `run.bat`) e acesse o endereço do frontend.

As histórias US01a a US05 já estavam na base do sistema. Nesta Sprint 5 foram implementadas US13, US14, US06 e US07.

## O que foi implementado

| História | Comportamento na interface | Backend | Frontend |
|---|---|---|---|
| US13 (custo de material) | Ao cadastrar uma entrada do negócio, exibe o campo opcional "Custo do material deste atendimento". Ao salvar, gera também uma saída do negócio na categoria "Material". Em entrada pessoal ou saída, não aparece e a API retorna erro 400. | `MovementService.create` (campo `materialCost`), `MovementRepository.sumAmountByCategoryNatureType` | `MovementFormPage` |
| US14 (quanto posso gastar) | Exibe no resumo o cartão "Quanto posso gastar este mês" (lucro real menos gastos pessoais). Quando fica negativo, altera o destaque visual e exibe aviso de que os gastos superaram o rendimento do negócio. | `MovementService.getMonthSummary` (`podeGastar`) | `SummaryPage` |
| US06 (categorias) | Permite criar novas categorias ("Ou crie uma nova categoria", de 2 a 20 caracteres alfanuméricos, até 10 por usuário), reaproveitando categoria existente se o nome repetir ignorando maiúsculas/minúsculas. Exibe "Gastos por categoria" no resumo. | pacote `category` (`CategoryService`, `CategoryController`, migração `V2__create_categories.sql`); `MovementRepository.sumAmountByCategory` | `MovementFormPage`, `SummaryPage` |
| US07 (mês específico) | Tela `/historico` com navegação por mês anterior/próximo, seletor de mês, totais de entradas, saídas e saldo, e listagem da mais recente para a mais antiga. Mês inválido ou futuro retorna para o mês atual. | `GET /api/movements/history?month=AAAA-MM` (`MovementService.getHistory`) | `HistoryPage`, links em `HomePage` e `SummaryPage` |

Endpoints adicionados/atualizados: `GET /api/categories`, `POST /api/categories` e `GET /api/movements/history`.

Ajuste realizado durante o desenvolvimento: o resumo enviava o mês em `AAAA-MM` enquanto o backend esperava data completa; o backend foi ajustado para aceitar ambos os formatos.

## Roteiro de teste manual

Executar com `run-demo.bat` (conta de demonstração) e registrar o resultado de cada passo.

| # | Passo | Comportamento esperado | Resultado |
|---|---|---|---|
| 1 | Cadastrar entrada do negócio de R$ 200,00 com material de R$ 30,00 | Cria a entrada e uma saída "Material: ..." de R$ 30,00 | |
| 2 | Informar material em saída ou entrada pessoal | Campo não aparece; requisição direta na API retorna 400 | |
| 3 | Abrir a tela de resumo | Exibe "Quanto posso gastar este mês" = lucro real − gastos pessoais | |
| 4 | Registrar gasto pessoal maior que o lucro real | Destaque visual muda e exibe o aviso correspondente | |
| 5 | Criar categoria "Transporte" e lançar saída nela | Categoria aparece nas opções e em "Gastos por categoria" | |
| 6 | Tentar criar "transporte" | Reaproveita "Transporte" sem criar duplicata | |
| 7 | Tentar criar categoria com `<script>` | Bloqueada pela validação | |
| 8 | Reiniciar o backend | Categoria criada permanece salva | |
| 9 | Acessar `/historico` e navegar entre meses | Totais e lista atualizam; "Próximo mês" fica indisponível no mês atual | |
| 10 | Acessar `/historico?mes=2099-01` | Exibe o mês atual | |
| 11 | Cadastrar descrição com `<b>x</b>` | Renderiza como texto puro, sem interpretar HTML | |

## Próximos passos

Seguir nas próximas sprints com US08, US09 e US10, além de ampliar os testes e consolidar a versão parcial do sistema.