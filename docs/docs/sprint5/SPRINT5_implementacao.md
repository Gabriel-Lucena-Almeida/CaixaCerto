# Sprint 5 — Implementação (CaixaCerto)

Linguagem: Java 17+, sem bibliotecas externas. Rodar: `rodar.bat --demo` (Windows) ou `./rodar.sh --demo` e abrir http://localhost:8080 (conta `demo@caixacerto.local`, senha `demo1234`).

## O que foi feito em cada história

| História | O que o usuário vê | Onde no código |
|---|---|---|
| **US13** custo de material | Ao registrar uma **entrada do negócio**, um campo opcional "Custo do material deste atendimento". Ao salvar, o sistema cria também uma saída do negócio na categoria "Material". Para entradas pessoais ou saídas o servidor recusa (erro 400). | `Servidor.registrarSalvar`, `Paginas.registrar`, `Resumo.materialDoMes` |
| **US14** quanto posso gastar | Cartão no resumo: lucro real menos os gastos pessoais. Se ficar negativo, o cartão muda de cor e avisa que o gasto passou do que o negócio rendeu. | `Resumo.podeGastar`, `Paginas.resumo` |
| **US06** categorias | Além das categorias prontas, o usuário cria a sua ("Ou crie uma nova categoria", 2 a 20 letras/números, máximo 10). Nomes repetidos são reaproveitados sem diferenciar maiúsculas. O resumo mostra "Gastos por categoria". As categorias ficam salvas por usuário. | `Repositorio.categoriasDe/adicionarCategoria`, `Resumo.gastosPorCategoria` |
| **US07** mês específico | Nova tela `/historico` com mês anterior/próximo e um seletor de mês, com total de entradas, saídas e saldo, e a lista da mais recente para a mais antiga. Mês inválido ou futuro volta para o mês atual. | `Servidor` (rota `/historico`), `Paginas.historico` |

Mudanças de arquivos: `Paginas.java`, `Repositorio.java`, `Resumo.java`, `Servidor.java` e `README.md`. Novo arquivo de dados: `dados/categorias.tsv`.

## Como testamos

Testes manuais com o app rodando (curl e navegador), sempre com a conta de demonstração:

- US13: entrada de R$ 200 com material de R$ 30 gerou as duas movimentações; material em saída ou em entrada pessoal retornou 400.
- US14: com lucro real de R$ 140 e gastos pessoais de R$ 100, o cartão mostrou R$ 40; com gastos pessoais altos mostrou valor negativo e o aviso.
- US06: categoria "Transporte" criada, reaproveitada com "transporte", sobreviveu a reiniciar o servidor; nome com `<script>` foi recusado.
- US07: mês com totais corretos; mês futuro, inválido e acesso sem login (redireciona para entrar) tratados.
- Segurança: texto com HTML na descrição aparece escapado na tela.

## Observações honestas

- As histórias US01a a US05 já estavam na base do repositório antes da Sprint 5; por isso a sprint implementou as próximas por prioridade.
- Parte do código foi feita com apoio de IA, como permitido no enunciado, e foi revisada e testada pela equipe.
- As estimativas em pontos devem ser confirmadas pela dupla numa rodada real de Planning Poker.

## Próximos passos (Sprint 6)

US08, US09 e US10; banco de dados no lugar dos arquivos.
