# Ata da Sprint Retrospective — Sprint 6

**Projeto:** CaixaCerto  
**Equipe:** Gabriel Lucena e Yann Wagner  
**Data:** 10/12/2026  
**Duração da Sprint:** 7 dias (04/12 a 10/12/2026)  
**Facilitador:** Gabriel Lucena  
**Participantes:** Gabriel Lucena, Yann Wagner

---

## 1. Contexto da Sprint

| Métrica | Valor |
|---|---|
| **Sprint Goal** | Implementar US08 (Metas/Objetivos) |
| **Story Points planejados** | 8 SP |
| **Story Points entregues** | 8 SP |
| **Velocity** | 8 SP/sprint |
| **Dias úteis** | 7 |
| **USs concluídas** | 1/1 (US08) |
| **Bugs encontrados** | 0 |
| **Testes automatizados** | 17 novos (total 32) |

---

## 2. O que funcionou bem (Continue)

| Item | Detalhes |
|---|---|
| **TDD bem aplicado** | Fase RED (testes primeiro) → GREEN (implementação mínima) → REFACTOR funcionou; 17 testes cobrindo todos os CAs + edge cases |
| **Arquitetura consistente** | Seguiu o mesmo padrão do `CategoryService` (entity, repository, service, controller, migration, DTOs) — facilitou implementação e revisão |
| **Validações centralizadas** | `GoalService` concentra regras de negócio (valor > 0, prazo futuro, nome obrigatório, teto 100%) — evita duplicação no frontend |
| **Isolamento por usuário** | `findByIdAndUser` garante que usuário só acessa próprias metas — segurança desde o início |
| **Frontend reutilizou componentes** | `Button` (variant brand), `Input`, `Card`, `RadioGroup`, `Progress` — consistência visual sem CSS novo |
| **Formatação BR no frontend** | Input de valor com vírgula, blur formata 2 casas, parse para centavos — UX fluida |
| **Commits limpos** | Mensagens sem referência a IA, histórico legível |
| **Documentação junto ao código** | Planejamento, implementação, roteiro de teste, checklist, review e retrospective na pasta `docs/sprint6/` |

---

## 3. O que pode melhorar (Start/Change)

| Item | Detalhes | Ação para próxima sprint |
|---|---|---|
| **Tempo de setup do TDD** | Criar entity, repository, service, controller, migration, DTOs, teste — levou ~60% do tempo da sprint | Criar script/template para gerar boilerplate de nova feature (entity + repo + service + controller + test) |
| **Testes de integração faltando** | Só testes de unidade (mock); não testamos endpoint real + Flyway + banco | Adicionar `@SpringBootTest` com Testcontainers/SQLite para testar fluxo completo |
| **Frontend: recarregar página após aporte** | `window.location.reload()` em `QuickContribute` — funciona mas não é reativo | Usar `queryClient.invalidateQueries({ queryKey: ['goals'] })` no `onSuccess` do `useContributeGoal` |
| **Validação de data no frontend** | Backend valida prazo futuro, mas frontend não impede selecionar data passada no date picker | Adicionar `min={hoje}` no input type=date (já feito) + toast de erro se backend retornar 400 |
| **Tratamento de erro de rede** | Se backend cair, frontend mostra erro genérico | Padronizar `handleApiError` com toast/notificação visual consistente |
| **Acessibilidade no RadioGroup (box)** | `variant="box"` usa `RadioOption` mas foco visível podia ser mais evidente | Revisar CSS `.radio-box input:focus-visible + span` para ring mais forte |

---

## 4. Métricas de Qualidade

| Métrica | Sprint 5 | Sprint 6 | Tendência |
|---|---|---|---|
| Testes unitários (backend) | 15 | 32 (+17) | 📈 Crescendo |
| Cobertura de CAs por testes | 100% (US06) | 100% (US08) | ✅ Mantido |
| Build success rate | 100% | 100% | ✅ Estável |
| Bugs em produção | 0 | 0 | ✅ Zero |
| Tempo médio por SP | ~1.5 dias/SP | ~0.9 dias/SP | 📈 Melhorando |

---

## 5. Action Items para Sprint 7

| # | Ação | Responsável | Prazo | Critério de Sucesso |
|---|---|---|---|---|
| 1 | Criar template/script para nova feature (entity → test) | Gabriel | Início Sprint 7 | Reduz setup em 50% |
| 2 | Adicionar testes de integração (`@SpringBootTest`) | Yann | Meio Sprint 7 | 3 testes de integração passando |
| 3 | Corrigir `QuickContribute` para usar `invalidateQueries` | Gabriel | Início Sprint 7 | Lista atualiza sem reload |
| 4 | Padronizar toast de erro no frontend | Yann | Meio Sprint 7 | Componente `Toast` reutilizável |
| 5 | Revisar acessibilidade RadioGroup box | Gabriel | Fim Sprint 7 | Focus ring visível em todos |

---

## 6. Lições Aprendidas

1. **TDD paga-se:** O tempo investido nos 17 testes (fase RED) evitou bugs na implementação — a fase GREEN foi direta, sem idas e vindas.
2. **Padrão consistente acelera:** Copiar estrutura de `Category` para `Goal` fez a implementação ser previsível e revisável.
3. **Validação no service, não no controller:** Centralizar regras em `GoalService` permite reuso (ex: futuro CLI, jobs) e testa isolado.
4. **Formato BR no input:** O `onBlur` formatando `50` → `50,00` e `parseBR` convertendo para centavos eliminou bugs de "valor errado".
5. **Documentação viva:** Escrever planejamento, implementação, roteiro e checklist *durante* a sprint evita correr no final.

---

## 7. Assinaturas

| Papel | Nome | Assinatura |
|---|---|---|
| Facilitador / Dev 1 | Gabriel Lucena | _______________ |
| Dev 2 | Yann Wagner | _______________ |

---

**Próxima Retrospective:** Início da Sprint 7 (11/12/2026) — revisar action items acima.