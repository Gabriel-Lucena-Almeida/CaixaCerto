# Ata da Sprint Review — Sprint 4

**Projeto:** CaixaCerto, gestão financeira para jovens empreendedores
**Data:** 14/11/2026
**Local:** Chamada pelo Discord
**Participantes:** Gabriel Lucena e Yann Wagner

## Objetivo da sprint

Partir das User Stories e chegar a uma arquitetura, usando o roteiro de prompts da atividade.

## O que foi entregue

- User Stories refinadas (13 histórias atômicas, no padrão "Como..., eu quero..., para que...").
- Agrupamento das histórias em 4 domínios funcionais.
- Componentes, estilo arquitetural (três camadas) e interfaces.
- Diagrama de componentes em PlantUML (v1 e v2), com o arquivo fonte e a imagem.
- Backlog atualizado para a v4, com a US01 dividida.
- Registro dos prompts, da IA usada e das respostas, com a checagem do time.

## Feedback dos participantes

**Gabriel:** No geral, o resultado da entrega foi bom. A atividade ajudou a ver o sistema como um todo, com o que cada parte faz e como elas se conectam. Conferir o que a IA entregou deu trabalho, mas melhorou o resultado, como ao dividir a US01. As complicações vieram de um dos participantes ter ficado doente e da quantidade de trabalhos dessas semanas.
**Yann:** Acho que chegamos a um bom resultado, apesar de a sprint ter sido corrida. Um de nós adoeceu e ainda tivemos muitas provas e trabalhos de outras disciplinas, então foi preciso se organizar melhor. Mesmo assim, conseguimos fechar a arquitetura e tomar as decisões principais, como o banco de dados.

## Decisões

- Adotar a arquitetura em três camadas (monolito) para o CaixaCerto.
- Dividir a US01 em criar conta e entrar.
- Usar SQLite como banco de dados.
- Manter a revisão de segurança feita pelos dois.

## Pendências e próximos passos

Seguir para a implementação, a partir dos componentes e das interfaces definidos.
