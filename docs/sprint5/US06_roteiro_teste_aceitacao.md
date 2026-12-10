# Roteiro de Teste de Aceitação — US06 (Categorias)

**Sprint:** 5  
**User Story:** US06 — Organizar gastos por categorias  
**Critérios de Aceitação:** CA01 a CA07 (Given-When-Then)

---

## Objetivo
Validar com o cliente/PO que a funcionalidade de categorias atende às necessidades do usuário final, executando os cenários na interface real do sistema.

---

## Preparação
1. Subir o sistema: `run-demo.bat` (ou `docker-compose up --build`)
2. Acessar: http://localhost:5173
3. Fazer login com a conta de demonstração ou criar uma nova conta
4. Navegar para a tela de **Registrar Movimentação** (botão "+" na Home)

---

## Cenários de Teste

### CT01 — Criar categoria nova válida (CA01)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Na tela de registrar movimentação, clicar em "Ou crie uma nova categoria" | Abre modal/input para nova categoria |
| 2 | Digitar "Ferramentas" e confirmar | Categoria "Ferramentas" é salva e aparece na lista |
| 3 | Registrar uma saída com essa categoria | Saída aparece no histórico e no resumo "Gastos por categoria" |
| 4 | Reiniciar o backend | Categoria "Ferramentas" permanece salva |

**Critério:** CA01 ✅

---

### CT02 — Nome inválido: nulo, vazio, 1 letra, >20 chars, símbolos (CA02)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Tentar criar categoria com nome vazio (apenas espaços) | Erro: "Use de 2 a 20 letras ou números no nome da categoria." |
| 2 | Tentar criar "A" (1 letra) | Mesmo erro |
| 3 | Tentar criar "Abcdefghijklmnopqrstuvwxyz" (>20 chars) | Mesmo erro |
| 4 | Tentar criar "Mat@" (com símbolo) | Mesmo erro |
| 5 | Tentar criar "Com Símbolo!" | Mesmo erro |
| 6 | Verificar se nenhuma dessas foi salva | Nenhuma categoria inválida aparece na lista |

**Critério:** CA02 ✅

---

### CT03 — Categoria já existe para o usuário (case-insensitive) (CA03)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Usuário já tem "Ferramentas" | — |
| 2 | Tentar criar "ferramentas" (minúsculo) | Reaproveita "Ferramentas" existente, não cria duplicata |
| 3 | Listar categorias | Apenas uma "Ferramentas" aparece |

**Critério:** CA03 ✅

---

### CT04 — Categoria já é padrão do sistema (CA04)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Tentar criar "material" (minúsculo) | Devolve "Material" (categoria pronta oficial) |
| 2 | Tentar criar "ALUGUEL" (maiúsculo) | Devolve "Aluguel" |
| 3 | Verificar se não salvou nova | Lista de categorias próprias não aumentou |

**Critério:** CA04 ✅

---

### CT05 — Limite de 10 categorias próprias (CA05)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Usuário cria 10 categorias próprias diferentes | Todas salvas |
| 2 | Tentar criar a 11ª categoria | Erro: "Você já tem 10 categorias próprias." |
| 3 | Verificar se a 11ª não foi salva | Total de categorias próprias continua 10 |

**Critério:** CA05 ✅

---

### CT06 — Listagem: 5 prontas primeiro, depois próprias (CA06)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Usuário tem categorias próprias "Ferramentas" e "Transporte" | — |
| 2 | Abrir seletor de categorias no formulário | Ordem: Material, Aluguel, Divulgação, Taxas, Outros, Ferramentas, Transporte |
| 3 | Verificar no resumo "Gastos por categoria" | Mesma ordem |

**Critério:** CA06 ✅

---

### CT07 — Resolver categoria inexistente → "Outros" (CA07)
| Passo | Ação | Resultado Esperado |
|-------|------|-------------------|
| 1 | Registrar movimentação com categoria "InexistenteQueNaoExiste" via API direta | Sistema resolve para "Outros" |
| 2 | Ver no resumo "Gastos por categoria" | Valor aparece sob "Outros" |
| 3 | Passar `null` como categoria | Resolve para "Outros" |

**Critério:** CA07 ✅

---

## Observações para o Cliente/PO
- As 5 categorias padrão (Material, Aluguel, Divulgação, Taxas, Outros) são fixas e não contam no limite de 10.
- Nomes são normalizados: trim, colapso de espaços múltiplos, case-insensitive para duplicatas.
- Validação: apenas letras, números e espaços (2 a 20 caracteres).
- A categoria "Outros" serve como fallback para qualquer valor não reconhecido.