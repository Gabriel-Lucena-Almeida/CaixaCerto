# Sprint 4 — Do Requisito à Arquitetura (CaixaCerto)

**Equipe:** Gabriel Lucena e Yann Wagner

Nesta sprint partimos das User Stories do CaixaCerto e usamos uma IA generativa, seguindo o roteiro de quatro prompts da atividade, para chegar a uma arquitetura. A IA não foi aceita no automático: depois de cada resposta, o time conferiu o resultado e registrou o que foi mantido e o que foi ajustado.

## 1. IA usada

- **Ferramenta:** Claude, assistente de IA da Anthropic, usado por conversa.
- **Como usamos:** colamos o texto de cada prompt do roteiro junto com as User Stories do backlog (v3, histórias funcionais) e usamos a resposta como entrada do prompt seguinte, depois de conferida.
- **Diagrama:** o código PlantUML da resposta foi renderizado na ferramenta PlantUML para gerar a imagem.
- **Cuidado:** a atividade alerta para alucinação de componentes e variação de nomes. Por isso conferimos cada componente com as histórias e com a base do aplicativo que já construímos em Java.

## 2. Prompt 1: Refinamento e validação das User Stories

**Prompt usado**

> Atue como um Engenheiro de Requisitos Sênior. Analise a seguinte lista de User Stories e seus critérios de aceitação. Identifique: (1) histórias mal-formadas sem o padrão 'Como [papel], eu quero [meta], para que [benefício]', (2) termos ambíguos ou subjetivos, (3) User Stories complexas e, (4) inadequação das User Stories aos critérios INVEST. Reescreva cada User Story de forma clara e atômica.

**Entrada:** User Stories funcionais do backlog v3 (US01 a US10, US13 e US14) com critérios de aceitação.

**Resposta da IA (resumo do diagnóstico)**
1. **Fora do padrão:** todas usavam "para [benefício]" em vez de "para que [benefício]".
2. **Termos ambíguos:** "poucos toques" (US02), "lucro real" e "resumo" (US05), "histórico" (US07), "contas" (US09) e "hábitos" (US10).
3. **Histórias complexas:** US01 junta criar conta e entrar. US03 citava categoria nos critérios, mas categoria é a US06.
4. **INVEST:** US01 não era Pequena (dois comportamentos). US03 não era Independente (dependia da US06).

**Resposta da IA (histórias reescritas)**
- **US01a:** Como jovem empreendedora, eu quero criar uma conta com nome, e-mail e senha, para que meus dados financeiros fiquem protegidos e só eu os acesse.
- **US01b:** Como usuária com conta, eu quero entrar com meu e-mail e minha senha, para que eu acesse minhas movimentações.
- **US02:** Como autônoma, eu quero registrar uma entrada de dinheiro informando valor, data e descrição, para que eu não esqueça o que recebi.
- **US03:** Como autônoma, eu quero registrar uma saída de dinheiro informando valor, data e descrição, para que eu saiba para onde meu dinheiro foi.
- **US04:** Como empreendedora, eu quero marcar cada movimentação como "negócio" ou "pessoal", para que eu separe as finanças do negócio das pessoais.
- **US05:** Como empreendedora, eu quero ver no resumo do mês quanto entrou, quanto saiu e o lucro real do negócio (entradas do negócio menos saídas do negócio), para que eu saiba quanto o negócio realmente rendeu.
- **US06:** Como usuária, eu quero organizar meus gastos por categorias, para que eu entenda onde gasto mais.
- **US07:** Como usuária, eu quero ver minhas movimentações de um mês específico, para que eu consulte meses anteriores.
- **US08:** Como usuária, eu quero criar uma meta com nome, valor, prazo e objetivo (por exemplo, comprar material ou fazer um curso), para que eu junte dinheiro para algo importante e acompanhe o progresso.
- **US09:** Como empreendedora, eu quero cadastrar contas a pagar com data de vencimento e receber um aviso um dia antes, para que eu não atrase nem pague multa.
- **US10:** Como usuária, eu quero ver um gráfico dos meus gastos por categoria no mês, para que eu entenda meus gastos sem fazer conta.
- **US13:** Como autônoma, eu quero registrar o custo de material de cada atendimento, para que eu saiba quanto realmente lucro em cada serviço.
- **US14:** Como autônoma, eu quero ver quanto posso gastar sem prejudicar o negócio, para que eu não misture o que é meu com o que ainda preciso usar no negócio.

**Checagem do time**

| Mudança sugerida pela IA | Decisão do time |
|---|---|
| Trocar "para" por "para que" em todas as histórias | Mantida: segue o padrão pedido pela professora |
| Dividir US01 em US01a (criar conta) e US01b (entrar) | Mantida: são dois comportamentos distintos; US01b depende da US01a, o que é aceitável |
| Tirar "categoria" dos critérios da US03 | Mantida: categoria é assunto da US06 e a US03 ficou independente |
| Trocar "poucos toques" por critério medido | Mantida: a medida (3 toques, menos de 1 minuto) já está no requisito RNF01 |
| Explicar "lucro real" na US05 | Mantida: deixa claro como o número é calculado |
| Trocar "histórico" por "movimentações de um mês" na US07 | Mantida: elimina o termo vago |
| Unir US02 e US03 em "registrar movimentação" | Não aplicada: entrada e saída têm critérios diferentes e a entrevistada tratou as duas separadamente |

O resultado desta etapa, 13 histórias atômicas, é a entrada do Prompt 2.

## 3. Prompt 2: Agrupamento semântico e domínios funcionais

**Prompt usado**

> Atue como um Arquiteto de Software. Analise as User Stories validadas abaixo e agrupe-as em tópicos/domínios funcionais coesos (ex: Autenticação, Gestão de Usuários, Controle de Acesso, Relatórios/Analytics). Para cada grupo, forneça o nome do domínio, as histórias pertencentes e os principais conceitos-chave envolvidos.

**Resposta da IA**

**Domínio 1: Contas e Acesso**
- Histórias: US01a, US01b.
- Conceitos-chave: conta, senha protegida, sessão, privacidade, exclusão da conta.

**Domínio 2: Movimentações Financeiras**
- Histórias: US02, US03, US04, US06, US13.
- Conceitos-chave: movimentação (entrada ou saída), tipo (negócio ou pessoal), categoria, custo de material, valor em centavos.

**Domínio 3: Resumo e Consulta**
- Histórias: US05, US07, US10, US14.
- Conceitos-chave: resumo do mês, lucro real, quanto sobrou, período, gráfico.

**Domínio 4: Metas e Lembretes**
- Histórias: US08, US09.
- Conceitos-chave: meta, objetivo, progresso, conta a pagar, vencimento, aviso.

**Checagem do time**
- Todas as 13 histórias aparecem em exatamente um grupo, sem repetição e sem sobrar nenhuma.
- US13 (custo de material) ficou em Movimentações, e não em Resumo, porque é um dado registrado junto com a movimentação. Mantido.
- US14 ficou em Resumo e Consulta, porque usa o cálculo do resumo do mês. Mantido.
- A exclusão da conta, que vem do requisito de privacidade (RNF05), foi acrescentada ao domínio Contas e Acesso.

## 4. Prompt 3: Componentes e estilo arquitetural

**Prompt usado**

> Atue como um Arquiteto de Software Principal. Com base nos grupos funcionais definidos anteriormente: 1. Mapeie cada grupo para um componente arquitetural específico. 2. Recomende o estilo arquitetural mais adequado para o sistema (ex: Arquitetura em Três Camadas, Microsserviços ou Pub/Sub) justificando com base nas necessidades de escalabilidade, desacoplamento e transações. 3. Liste as interfaces públicas (contratos de API/métodos) e dependências necessárias entre esses componentes.

**Resposta da IA**

**1. Componentes**
- **Módulo de Contas e Acesso** (domínio 1).
- **Módulo de Movimentações** (domínio 2).
- **Módulo de Resumo e Consulta** (domínio 3).
- **Módulo de Metas e Lembretes** (domínio 4, previsto para as próximas sprints).
- Componentes de apoio: **Telas Web**, **Controlador de Requisições** e **Repositório de Dados**.

**2. Estilo recomendado: Arquitetura em Três Camadas (monolito)**, com apresentação, negócio e dados, no mesmo padrão do MVC.
- **Escalabilidade:** o produto tem poucos usuários no começo (meta de 100 no primeiro semestre). Um único processo dá conta, e microsserviços seriam mais caros e mais complexos sem necessidade.
- **Desacoplamento:** as camadas e as interfaces entre os módulos separam as responsabilidades. Dá para trocar o armazenamento (arquivos por banco) sem mexer nas regras.
- **Transações:** registrar uma movimentação e recalcular o resumo são operações simples, no mesmo banco. Isso evita as transações distribuídas que os microsserviços exigem.
- **Pub/Sub:** não é necessário agora. Pode ser avaliado depois para os lembretes (aviso um dia antes do vencimento).
- **Equipe e prazo:** duas pessoas, um semestre e nenhum orçamento favorecem uma estrutura simples.

**3. Interfaces públicas e dependências**
- **IAutenticacao:** criarConta(nome, email, senha), entrar(email, senha), sair(), excluirConta().
- **IMovimentacoes:** registrar(usuario, entradaOuSaida, negocioOuPessoal, valor, data, descricao, categoria, custoMaterial), listar(usuario, mes), corrigirTipo(movimentacao, tipo).
- **IResumo:** resumoDoMes(usuario, mes) retorna entradas, saídas, lucro real e quanto sobrou; gastoPorCategoria(usuario, mes); quantoPossoGastar(usuario).
- **IMetas:** criarMeta(usuario, nome, valor, prazo, objetivo), progresso(meta), cadastrarConta(usuario, descricao, vencimento), avisosDoDia(usuario).
- **IRepositorio:** salvar(...), buscar(...) usados por todos os módulos de negócio.
- **Dependências:** Telas → Controlador → interfaces dos módulos. Resumo depende de IMovimentacoes. Metas depende de IResumo. Todos os módulos usam IRepositorio.

**Checagem do time**
- Conferimos os componentes com a base do aplicativo em Java: Servidor (controlador), Paginas (telas), Seguranca (contas e acesso), Movimento e Dinheiro (movimentações), Resumo (resumo e consulta) e Repositorio (dados). Os nomes e as responsabilidades batem com o que já existe.
- O Módulo de Metas e Lembretes ainda não existe no código. Mantivemos no desenho, marcado como previsto, porque US08 e US09 estão no backlog.
- A recomendação de monolito em três camadas faz sentido para o nosso caso. A justificativa de escalabilidade e transações se apoia nos requisitos (poucos usuários, operações simples).

## 5. Prompt 4: Diagrama de Componentes em PlantUML

**Prompt usado**

> Atue como um Especialista em Modelagem UML. Com base na especificação de componentes e dependências gerada no passo anterior, crie o código em sintaxe PlantUML para um Diagrama de Componentes (UML 2.5). Inclua os componentes, suas interfaces expostas e as relações de dependência entre eles.

**Resposta da IA (código-fonte PlantUML)**

```plantuml
@startuml
title CaixaCerto - Diagrama de Componentes (arquitetura em camadas)
skinparam componentStyle uml2
skinparam shadowing false
left to right direction

package "Camada de Apresentação" {
  [Telas Web\n(Entrar, Início, Registrar, Resumo)] as Telas
  [Controlador de Requisições] as Controlador
}

package "Camada de Negócio" {
  [Módulo de Contas e Acesso] as Contas
  [Módulo de Movimentações] as Movs
  [Módulo de Resumo e Consulta] as Resumo
  [Módulo de Metas e Lembretes] as Metas
}

package "Camada de Dados" {
  [Repositório de Dados] as Repo
  database "Armazenamento\n(arquivos / banco)" as BD
}

interface "IAutenticacao" as IAut
interface "IMovimentacoes" as IMov
interface "IResumo" as IRes
interface "IMetas" as IMet
interface "IRepositorio" as IRep

Contas -up- IAut
Movs -up- IMov
Resumo -up- IRes
Metas -up- IMet
Repo -up- IRep

Telas ..> Controlador : usa
Controlador ..> IAut
Controlador ..> IMov
Controlador ..> IRes
Controlador ..> IMet

Resumo ..> IMov : lê movimentações
Metas ..> IRes : lê o resumo do mês

Contas ..> IRep
Movs ..> IRep
Resumo ..> IRep
Metas ..> IRep

Repo --> BD : grava e lê

note right of Metas
  Previsto para as próximas sprints
  (US08, US09)
end note
@enduml
```

**Versão 2 do diagrama (ajustada pelo time)**

Depois de conferir a primeira versão, o time evoluiu o diagrama: incluiu a usuária como ator, três notas de SEGURANÇA e o armazenamento definido como banco SQLite (decisão da próxima seção). O código da versão 2 é este:

```plantuml
@startuml
title CaixaCerto - Diagrama de Componentes v2 (arquitetura em três camadas, com segurança e dados)
skinparam componentStyle uml2
skinparam shadowing false
skinparam defaultFontSize 13
skinparam noteBackgroundColor #FFF8DC

actor "Usuária\n(navegador no celular ou PC)" as Usuaria

package "Camada de Apresentação" {
  [Telas Web\n(Entrar, Início, Registrar, Resumo)] as Telas
  [Controlador de Requisições] as Controlador
}

package "Camada de Negócio" {
  [Módulo de Metas e Lembretes] as Metas
  [Módulo de Resumo e Consulta] as Resumo
  [Módulo de Movimentações] as Movs
  [Módulo de Contas e Acesso\n(conta, login, sessão, exclusão)] as Contas
}

package "Camada de Dados" {
  [Repositório de Dados] as Repo
  database "Banco de dados SQLite\n(um arquivo)\nUsuários, Movimentações,\nMetas, Contas a pagar" as BD
}

interface "IMetas" as IMet
interface "IResumo" as IRes
interface "IMovimentacoes" as IMov
interface "IAutenticacao" as IAut
interface "IRepositorio" as IRep

Usuaria --> Telas : HTTP
Telas ..> Controlador : usa

Controlador ..> IMet
Controlador ..> IRes
Controlador ..> IMov
Controlador ..> IAut

Metas -up- IMet
Resumo -up- IRes
Movs -up- IMov
Contas -up- IAut

Metas ..> IRes : lê o resumo do mês
Resumo ..> IMov : lê movimentações

Metas ..> IRep
Resumo ..> IRep
Movs ..> IRep
Contas ..> IRep

Repo -up- IRep
Repo --> BD : grava e lê

note right of Controlador
  SEGURANÇA (proposta)
  Só "criar conta" e "entrar" são abertas.
  As demais exigem sessão válida.
end note

note bottom of Contas
  SEGURANÇA (proposta)
  Senha guardada de forma protegida,
  nunca em texto puro.
  Inclui a exclusão da conta (RNF05).
end note

note right of Repo
  SEGURANÇA (proposta)
  Toda busca e gravação recebe o usuário:
  cada pessoa só vê os próprios dados.
end note

note bottom of Metas
  Previsto para as próximas sprints
  (US08, US09)
end note
@enduml
```

**Imagem e fonte:** a imagem `arquitetura_caixacerto_v2.png` e o arquivo fonte `arquitetura_caixacerto_v2.puml` estão anexados nesta página. A primeira versão (`arquitetura_caixacerto.puml` e `.png`) também está anexada, para mostrar a evolução.

**Checagem do time**
- Todos os componentes do diagrama aparecem na especificação do Prompt 3 e nenhum componente foi inventado.
- As interfaces (IAutenticacao, IMovimentacoes, IResumo, IMetas e IRepositorio) e as dependências batem com o que foi descrito no passo anterior.
- Os nomes ficaram consistentes entre o texto e o diagrama. Nas interfaces, a ferramenta mostra os nomes sem acento.

## 6. Decisão do time: armazenamento em SQLite

A resposta da IA deixou o armazenamento em aberto ("arquivos ou banco"). Depois da conferência, o time decidiu usar **SQLite**:
- Cabe no projeto: poucos usuários, 2 pessoas e nenhum orçamento.
- Não precisa de servidor: é um arquivo dentro do app.
- Mantém os dados consistentes: registrar ou excluir não deixa nada pela metade.
- Facilita o resumo: somar o mês vira uma consulta.
- Trade-off: precisa de um driver, então o app deixa de ser Java puro. A troca passa pela interface IRepositorio, que isola o restante do código.

## 7. Riscos do uso de IA e como lidamos

- A IA pode inventar componentes ou mudar nomes entre as respostas. Por isso conferimos cada resposta com o backlog e com o código do aplicativo, e usamos um formato de saída fixo (PlantUML).
- Cada etapa só virou entrada da seguinte depois da nossa conferência. As decisões finais, como manter a arquitetura em camadas e a lista de User Stories, são do time.

## 8. Entregáveis desta página

- Novas User Stories: seção 2 desta página.
- Prompts, IA usada e respostas: seções 1 a 5.
- Imagem do modelo arquitetural (v1 e v2) e arquivos fonte PlantUML: anexos desta página.
- Backlog v4 (com a US01 dividida): página "Backlog do Produto — CaixaCerto (v4)".
