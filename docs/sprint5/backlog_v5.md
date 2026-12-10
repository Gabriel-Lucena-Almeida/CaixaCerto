# Backlog do Produto — CaixaCerto (v5)

**Equipe:** Gabriel Lucena e Yann Wagner  
**Sprint 5:** 12 dias | Capacidade: 13 Story Points  

A v5 adiciona estimativas de **Story Points** (Planning Poker) a cada User Story funcional, considerando esforço e complexidade de implementação. Prioridades: **Essencial** > **Importante** > **Desejável**.

---

## Tabela do Backlog (v5)

| ID da User Story | Prioridade de acordo com o cliente | Story Point definido com o Planning Poker |
|------------------|------------------------------------|-------------------------------------------|
| US01a | Essencial | 3 |
| US01b | Essencial | 2 |
| US02 | Essencial | 3 |
| US03 | Essencial | 3 |
| US04 | Essencial | 2 |
| US05 | Essencial | 5 |
| US06 | Importante | 5 |
| US07 | Importante | 3 |
| US08 | Importante | 8 |
| US09 | Importante | 8 |
| US10 | Desejável | 5 |
| US13 | Importante | 3 |
| US14 | Importante | 3 |

**Total do backlog funcional:** 53 SP  
**Já implementado (Sprints 1–4):** US01a, US01b, US02, US03, US04, US05 = **18 SP**  
**Implementado na Sprint 5:** US06, US07, US13, US14 = **14 SP** (1 SP acima da capacidade — US14 entrou por ser dependência direta do US05)  
**Restante para próximas sprints:** US08 (8), US09 (8), US10 (5) = **21 SP**

---

## Seleção para Sprint 5 (13 SP)

| ID da User Story | Prioridade de acordo com o cliente | Story Point | Decisão |
|------------------|------------------------------------|-------------|---------|
| US06 | Importante | 5 | ✅ Selecionada |
| US07 | Importante | 3 | ✅ Selecionada |
| US13 | Importante | 3 | ✅ Selecionada |
| US14 | Importante | 3 | ✅ Selecionada (depende do US05) |
| **Total** | | **14** | **1 SP acima — aceito por dependência forte** |

**Não couberam na Sprint 5:**
- US08 (8 SP) — meta/objetivo
- US09 (8 SP) — contas a pagar com notificação
- US10 (5 SP) — gráfico por categoria

---

## Próximas Sprints Sugeridas

| Sprint | Capacidade | USs Candidatas | Total SP |
|--------|------------|----------------|----------|
| Sprint 6 | 13 SP | US08 (8) + US10 (5) | 13 |
| Sprint 7 | 13 SP | US09 (8) + refino/testes | 8–13 |

---

## Critérios de Planning Poker Usados

- **1 SP:** Trivial (configuração, ajuste visual)
- **2 SP:** Simples (CRUD básico, endpoint único)
- **3 SP:** Médio (formulário + validação + integração)
- **5 SP:** Complexo (múltiplas telas, regras de negócio, agregação)
- **8 SP:** Muito complexo (fluxo multi-etapa, notificações, background jobs)
- **13 SP:** Épico (dividir obrigatoriamente)
