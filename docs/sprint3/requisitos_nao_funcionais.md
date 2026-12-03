# Sprint 3 — Requisitos não funcionais (CaixaCerto)

**Equipe:** Gabriel Lucena e Yann Wagner

Nesta sprint escrevemos as User Stories de requisitos não funcionais do CaixaCerto, conferimos se faltava algum requisito e atualizamos o backlog para a versão 3 (v3). Usamos como referência o exemplo de User Stories que a professora anexou, que traz uma seção própria de requisitos não funcionais.

## 1. Como chegamos nestes requisitos

- O Documento de Visão já previa cinco requisitos não funcionais: usabilidade, desempenho, segurança e privacidade, compatibilidade e acessibilidade. Transformamos cada um em User Story.
- Conferimos o que a entrevista com a usuária mostrou e o que faltava: ela só aceita gastar uns 5 minutos por dia, quer um app "simples e visual", usa quase tudo pelo celular e não sabe exatamente quanto sobrou no mês.
- Com isso, acrescentamos três requisitos que não estavam representados: simplicidade visual (RNF02), confiabilidade dos valores (RNF08) e confiabilidade dos dados (RNF09).

## 2. User Stories de requisitos não funcionais

### RNF01 — Usabilidade (rapidez)

- **User Story:** Como autônoma com pouco tempo, quero registrar uma movimentação em no máximo 3 toques e em menos de 1 minuto, para fazer isso logo depois de cada atendimento.
- **Critérios de aceitação:** Medindo o registro, ele leva no máximo 3 toques e menos de 1 minuto; o botão de registrar fica visível na tela inicial.
- **Prioridade:** Must
- **Impacto no design:** Tela de registro com poucos campos e botão de registrar sempre à vista.
- **Fonte:** Mistura
- **Versão:** v3

### RNF02 — Usabilidade (simplicidade visual)

- **User Story:** Como usuária que larga apps complicados, quero telas simples e visuais, com textos curtos e botões grandes, para usar o app sozinha e sem me perder.
- **Critérios de aceitação:** Cada tela tem uma ação principal clara; os textos não usam termos de contabilidade; uma pessoa nova consegue registrar a primeira entrada sem ajuda.
- **Prioridade:** Must
- **Impacto no design:** Poucas telas (entrar, início, registrar, resumo) e linguagem do dia a dia.
- **Fonte:** Mistura
- **Versão:** v3

### RNF03 — Desempenho

- **User Story:** Como usuária que usa o celular entre atendimentos, quero que as telas principais abram em até 3 segundos com internet comum, para não perder tempo.
- **Critérios de aceitação:** As telas de início, registrar e resumo carregam em até 3 segundos em celular com internet comum.
- **Prioridade:** Must
- **Impacto no design:** Páginas leves, sem bibliotecas pesadas e com poucos recursos para carregar.
- **Fonte:** Mistura
- **Versão:** v3

### RNF04 — Segurança

- **User Story:** Como usuária, quero que minha senha seja guardada de forma protegida e que só eu veja meus dados financeiros, para que ninguém acesse o meu dinheiro.
- **Critérios de aceitação:** A senha nunca é guardada em texto aberto; cada conta só acessa as próprias movimentações; o acesso exige login.
- **Prioridade:** Must
- **Impacto no design:** Senha com hash e sal, sessão por cookie protegido e dados separados por usuário.
- **Responsabilidade:** Gabriel e Yann juntos (por tratar de dados financeiros, a revisão é em dupla)
- **Fonte:** Mistura
- **Versão:** v3

### RNF05 — Privacidade (LGPD)

- **User Story:** Como usuária, quero que o app peça só os dados necessários, me explique para que servem e me deixe excluir minha conta, para ter controle sobre minhas informações.
- **Critérios de aceitação:** O cadastro pede apenas nome, e-mail e senha; há aviso de privacidade; a opção "Excluir minha conta" apaga a conta e todos os registros.
- **Prioridade:** Must
- **Impacto no design:** Coleta mínima de dados e função de exclusão da conta desde a primeira versão.
- **Responsabilidade:** Gabriel e Yann juntos (por tratar de dados financeiros, a revisão é em dupla)
- **Fonte:** Mistura
- **Versão:** v3

### RNF06 — Compatibilidade (celular)

- **User Story:** Como usuária que faz quase tudo pelo celular, quero usar o app nos navegadores mais comuns, com a tela adaptada ao tamanho do aparelho, para não precisar instalar nada nem usar computador.
- **Critérios de aceitação:** O app funciona nos navegadores mais usados no celular (Chrome e Safari) e a tela se adapta sem precisar de zoom.
- **Prioridade:** Must
- **Impacto no design:** Layout responsivo, pensado primeiro para tela de celular.
- **Fonte:** Mistura
- **Versão:** v3

### RNF07 — Acessibilidade

- **User Story:** Como usuária com pouca familiaridade com tecnologia, quero boa leitura e botões fáceis de tocar, para usar o app sem dificuldade.
- **Critérios de aceitação:** Contraste mínimo de 4,5:1 entre texto e fundo; botões com pelo menos 44 px; a tela continua legível com a fonte aumentada.
- **Prioridade:** Should
- **Impacto no design:** Cores com contraste alto, botões grandes e texto que se ajusta ao tamanho da fonte.
- **Fonte:** Mistura
- **Versão:** v3

### RNF08 — Confiabilidade dos valores

- **User Story:** Como empreendedora, quero que as contas do app sejam exatas, para confiar no lucro que ele mostra.
- **Critérios de aceitação:** Os valores em reais são calculados sem erro de arredondamento; o lucro real é sempre entradas do negócio menos saídas do negócio.
- **Prioridade:** Must
- **Impacto no design:** Valores guardados em centavos (números inteiros), e não em números decimais.
- **Fonte:** Mistura
- **Versão:** v3

### RNF09 — Confiabilidade dos dados

- **User Story:** Como usuária, quero que o que eu registrei não se perca se eu fechar o app ou a internet cair, para não ter que anotar tudo de novo.
- **Critérios de aceitação:** Depois de salvar uma movimentação, ela continua no histórico ao reabrir o app; se der erro, o app avisa em linguagem simples e não apaga o que já estava salvo.
- **Prioridade:** Should
- **Impacto no design:** Gravação persistente dos dados e mensagens de erro claras.
- **Fonte:** Mistura
- **Versão:** v3

## 3. Como estes requisitos impactam o design do sistema

Os requisitos não funcionais definem escolhas da próxima fase, o design:

- **Rapidez e simplicidade (RNF01, RNF02):** poucas telas, com uma ação principal em cada uma, e o botão de registrar sempre à vista.
- **Desempenho e celular (RNF03, RNF06):** páginas leves e layout responsivo, pensado primeiro para a tela do celular.
- **Segurança e privacidade (RNF04, RNF05):** senha com hash e sal, sessão protegida, dados separados por usuário e opção de excluir a conta.
- **Acessibilidade (RNF07):** cores com bom contraste, botões grandes e texto que se ajusta ao tamanho da fonte.
- **Confiabilidade (RNF08, RNF09):** valores guardados em centavos, para evitar erro de arredondamento, e gravação persistente dos dados.

Na base do aplicativo que construímos em Java, essas decisões já aparecem: o servidor só atende no computador local, as senhas são guardadas com hash e os valores ficam em centavos.

## 4. Backlog do Produto: v3

O backlog v2 continua guardado na página "Atividade 4", e o v1 na página "Backlog do Produto — CaixaCerto (v1)".

**O que mudou da v2 para a v3**
- **Incluídas:** as nove User Stories de requisitos não funcionais acima (RNF01 a RNF09), todas com Fonte "Mistura".
- **Alteradas:** nenhuma.
- **Excluídas:** nenhuma.
- **Mantidas:** todas as User Stories da v2 (US01 a US10, US13 e US14, mais US11 e US12 já excluídas na v2).

A lista completa da v3 é a v2 mais as nove histórias de requisitos não funcionais da seção 2.
