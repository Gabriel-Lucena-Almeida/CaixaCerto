# Backlog do Produto — CaixaCerto (v4)

**Equipe:** Gabriel Lucena e Yann Wagner

A v4 nasceu da Sprint 4: as User Stories foram refinadas no padrão "Como [papel], eu quero [meta], para que [benefício]", e a US01 foi dividida em duas. As versões anteriores continuam guardadas no Notion: v1, v2 e v3.

## O que mudou da v3 para a v4

**Alteradas**
- **US01:** dividida em **US01a** (criar conta) e **US01b** (entrar), porque são dois comportamentos distintos.
- **US03:** a categoria saiu dos critérios, pois é assunto da US06. Assim a história ficou independente.
- **Todas as histórias funcionais:** reescritas no padrão "para que", com termos vagos trocados por termos claros (por exemplo, "histórico" virou "movimentações de um mês").

**Incluídas:** nenhuma.

**Excluídas:** nenhuma. As US11 e US12 continuam excluídas desde a v2.

**Mantidas:** as nove histórias de requisitos não funcionais (RNF01 a RNF09), sem alteração.

## Histórias funcionais

### US01a — Must — Alterada (dividida da US01)

- **User Story:** Como jovem empreendedora, eu quero criar uma conta com nome, e-mail e senha, para que meus dados financeiros fiquem protegidos e só eu os acesse.
- **Critérios de aceitação:** Cadastro com e-mail e senha; há aviso de privacidade antes de criar a conta; a senha não aparece em texto aberto.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US01b — Must — Alterada (dividida da US01)

- **User Story:** Como usuária com conta, eu quero entrar com meu e-mail e minha senha, para que eu acesse minhas movimentações.
- **Critérios de aceitação:** O login reconhece uma conta existente; com senha errada o app mostra erro e não entra; só entra quem informa os dados corretos.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US02 — Must — Alterada (redação)

- **User Story:** Como autônoma, eu quero registrar uma entrada de dinheiro informando valor, data e descrição, para que eu não esqueça o que recebi.
- **Critérios de aceitação:** Informo valor, data e descrição; leva no máximo 3 toques e menos de 1 minuto; entrada aparece no histórico.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US03 — Must — Alterada (categoria passou para a US06)

- **User Story:** Como autônoma, eu quero registrar uma saída de dinheiro informando valor, data e descrição, para que eu saiba para onde meu dinheiro foi.
- **Critérios de aceitação:** Informo valor, data e descrição; a saída aparece no histórico e reduz o total do período.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US04 — Must — Alterada (redação)

- **User Story:** Como empreendedora, eu quero marcar cada movimentação como "negócio" ou "pessoal", para que eu separe as finanças do negócio das pessoais.
- **Critérios de aceitação:** Toda movimentação exige um tipo; posso filtrar por tipo; posso corrigir o tipo depois.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US05 — Must — Alterada (redação)

- **User Story:** Como empreendedora, eu quero ver no resumo do mês quanto entrou, quanto saiu e o lucro real do negócio (entradas do negócio menos saídas do negócio), para que eu saiba quanto o negócio realmente rendeu.
- **Critérios de aceitação:** Resumo mostra, em destaque, quanto entrou, quanto saiu e o lucro real do negócio; atualiza ao registrar uma movimentação.
- **Prioridade:** Must
- **Fonte:** Mistura
- **Versão:** v4

### US06 — Should — Alterada (redação)

- **User Story:** Como usuária, eu quero organizar meus gastos por categorias, para que eu entenda onde gasto mais.
- **Critérios de aceitação:** Categorias padrão disponíveis; posso criar uma nova; resumo mostra o total por categoria.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

### US07 — Should — Alterada (redação)

- **User Story:** Como usuária, eu quero ver minhas movimentações de um mês específico, para que eu consulte meses anteriores.
- **Critérios de aceitação:** Filtro por mês; lista ordenada da mais recente; mostra total do período.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

### US08 — Should — Alterada (redação)

- **User Story:** Como usuária, eu quero criar uma meta com nome, valor, prazo e objetivo (por exemplo, comprar material ou fazer um curso), para que eu junte dinheiro para algo importante e acompanhe o progresso.
- **Critérios de aceitação:** Informo nome, valor e prazo; vejo o progresso em porcentagem; posso editar a meta.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

### US09 — Should — Alterada (redação)

- **User Story:** Como empreendedora, eu quero cadastrar contas a pagar com data de vencimento e receber um aviso um dia antes, para que eu não atrase nem pague multa.
- **Critérios de aceitação:** Cadastro conta com vencimento; recebo aviso 1 dia antes; posso marcar como paga.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

### US10 — Could — Alterada (redação)

- **User Story:** Como usuária, eu quero ver um gráfico dos meus gastos por categoria no mês, para que eu entenda meus gastos sem fazer conta.
- **Critérios de aceitação:** Gráfico de gastos por categoria no mês; leitura clara em tela de celular.
- **Prioridade:** Could
- **Fonte:** Mistura
- **Versão:** v4

### US13 — Should — Alterada (redação)

- **User Story:** Como autônoma, eu quero registrar o custo de material de cada atendimento, para que eu saiba quanto realmente lucro em cada serviço.
- **Critérios de aceitação:** Posso informar o custo de material junto com a entrada; o custo é descontado do lucro do negócio; o resumo do mês mostra o total gasto com material.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

### US14 — Should — Alterada (redação)

- **User Story:** Como autônoma, eu quero ver quanto posso gastar sem prejudicar o negócio, para que eu não misture o que é meu com o que ainda preciso usar no negócio.
- **Critérios de aceitação:** O resumo do mês mostra quanto sobrou depois das despesas do negócio; o valor separa o que é do negócio do que é pessoal; atualiza ao registrar uma movimentação.
- **Prioridade:** Should
- **Fonte:** Mistura
- **Versão:** v4

## Requisitos não funcionais (mantidos da v3)

### RNF01 — Usabilidade (rapidez)

- **User Story:** Como autônoma com pouco tempo, quero registrar uma movimentação em no máximo 3 toques e em menos de 1 minuto, para fazer isso logo depois de cada atendimento.
- **Critérios de aceitação:** Medindo o registro, ele leva no máximo 3 toques e menos de 1 minuto; o botão de registrar fica visível na tela inicial.
- **Prioridade:** Must
- **Impacto no design:** Tela de registro com poucos campos e botão de registrar sempre à vista.
- **Fonte:** Mistura
- **Versão:** v4

### RNF02 — Usabilidade (simplicidade visual)

- **User Story:** Como usuária que larga apps complicados, quero telas simples e visuais, com textos curtos e botões grandes, para usar o app sozinha e sem me perder.
- **Critérios de aceitação:** Cada tela tem uma ação principal clara; os textos não usam termos de contabilidade; uma pessoa nova consegue registrar a primeira entrada sem ajuda.
- **Prioridade:** Must
- **Impacto no design:** Poucas telas (entrar, início, registrar, resumo) e linguagem do dia a dia.
- **Fonte:** Mistura
- **Versão:** v4

### RNF03 — Desempenho

- **User Story:** Como usuária que usa o celular entre atendimentos, quero que as telas principais abram em até 3 segundos com internet comum, para não perder tempo.
- **Critérios de aceitação:** As telas de início, registrar e resumo carregam em até 3 segundos em celular com internet comum.
- **Prioridade:** Must
- **Impacto no design:** Páginas leves, sem bibliotecas pesadas e com poucos recursos para carregar.
- **Fonte:** Mistura
- **Versão:** v4

### RNF04 — Segurança

- **User Story:** Como usuária, quero que minha senha seja guardada de forma protegida e que só eu veja meus dados financeiros, para que ninguém acesse o meu dinheiro.
- **Critérios de aceitação:** A senha nunca é guardada em texto aberto; cada conta só acessa as próprias movimentações; o acesso exige login.
- **Prioridade:** Must
- **Impacto no design:** Senha com hash e sal, sessão por cookie protegido e dados separados por usuário.
- **Responsabilidade:** Gabriel e Yann juntos (por tratar de dados financeiros, a revisão é em dupla)
- **Fonte:** Mistura
- **Versão:** v4

### RNF05 — Privacidade (LGPD)

- **User Story:** Como usuária, quero que o app peça só os dados necessários, me explique para que servem e me deixe excluir minha conta, para ter controle sobre minhas informações.
- **Critérios de aceitação:** O cadastro pede apenas nome, e-mail e senha; há aviso de privacidade; a opção "Excluir minha conta" apaga a conta e todos os registros.
- **Prioridade:** Must
- **Impacto no design:** Coleta mínima de dados e função de exclusão da conta desde a primeira versão.
- **Responsabilidade:** Gabriel e Yann juntos (por tratar de dados financeiros, a revisão é em dupla)
- **Fonte:** Mistura
- **Versão:** v4

### RNF06 — Compatibilidade (celular)

- **User Story:** Como usuária que faz quase tudo pelo celular, quero usar o app nos navegadores mais comuns, com a tela adaptada ao tamanho do aparelho, para não precisar instalar nada nem usar computador.
- **Critérios de aceitação:** O app funciona nos navegadores mais usados no celular (Chrome e Safari) e a tela se adapta sem precisar de zoom.
- **Prioridade:** Must
- **Impacto no design:** Layout responsivo, pensado primeiro para tela de celular.
- **Fonte:** Mistura
- **Versão:** v4

### RNF07 — Acessibilidade

- **User Story:** Como usuária com pouca familiaridade com tecnologia, quero boa leitura e botões fáceis de tocar, para usar o app sem dificuldade.
- **Critérios de aceitação:** Contraste mínimo de 4,5:1 entre texto e fundo; botões com pelo menos 44 px; a tela continua legível com a fonte aumentada.
- **Prioridade:** Should
- **Impacto no design:** Cores com contraste alto, botões grandes e texto que se ajusta ao tamanho da fonte.
- **Fonte:** Mistura
- **Versão:** v4

### RNF08 — Confiabilidade dos valores

- **User Story:** Como empreendedora, quero que as contas do app sejam exatas, para confiar no lucro que ele mostra.
- **Critérios de aceitação:** Os valores em reais são calculados sem erro de arredondamento; o lucro real é sempre entradas do negócio menos saídas do negócio.
- **Prioridade:** Must
- **Impacto no design:** Valores guardados em centavos (números inteiros), e não em números decimais.
- **Fonte:** Mistura
- **Versão:** v4

### RNF09 — Confiabilidade dos dados

- **User Story:** Como usuária, quero que o que eu registrei não se perca se eu fechar o app ou a internet cair, para não ter que anotar tudo de novo.
- **Critérios de aceitação:** Depois de salvar uma movimentação, ela continua no histórico ao reabrir o app; se der erro, o app avisa em linguagem simples e não apaga o que já estava salvo.
- **Prioridade:** Should
- **Impacto no design:** Gravação persistente dos dados e mensagens de erro claras.
- **Fonte:** Mistura
- **Versão:** v4

