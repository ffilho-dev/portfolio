# Novo estudo de caso “Regras de negócio” — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** publicar (após a entrega entrar em produção) um 7º estudo de caso sobre regras de negócio explícitas, testáveis e seguras em sistema acadêmico legado.

**Architecture:** um único registro novo, na 1ª posição de `caseStudies` em `src/data/cases.ts`. A camada tipada já alimenta home, `/cases/[slug]`, busca, cartão de stack, currículo, PDF, sitemap e JSON-LD; nenhum componente muda. Testes com contagem fixa passam de 6 para 7.

**Tech Stack:** Next.js (App Router, SSG), TypeScript estrito, Vitest + Testing Library, pdf-lib.

**Spec:** `docs/superpowers/specs/2026-11-29-case-regras-de-negocio-design.md`

## Global Constraints

- 100% PT-BR; aspas tipográficas (“”) e reticências (…); nenhum anti-padrão visual do `AGENTS.md`.
- Zero nome ou sigla de instituição, nome de sistema, número de OS ou chamado, chave de tarefa, ID de registro, usuário, nome de componente curricular, dado de cliente ou URL interna — no código, nos testes, nos docs e nas mensagens de commit (repositório público).
- “41 testes unitários” é o único número novo (contado nas branches de origem: 13 + 2 + 10 + 16).
- O resultado afirma produção: a branch só vai para a `main` depois que as entregas estiverem em produção.
- Limites de `tests/data-integrity.test.ts`: `shortTitle` ≤ 48; 5 nós; rótulo ≤ 40; detalhe ≤ 90; stack ≥ 3.
- `/curriculo.pdf` em até 2 páginas A4.
- Branch `content/case-regras-de-negocio`, commitada e publicada no GitHub com o OK do Francisco; merge na `main` só depois de as entregas estarem em produção; autoria local conforme `AGENTS.md`.

## Review Focus

1. Termo confidencial no texto novo, nos docs ou na mensagem de commit — os testes só varrem `src/data` e o PDF. Coberto pela varredura avulsa da Task 2, passo 2.
2. Aspas retas no texto novo (regra do `AGENTS.md`). Coberto pela asserção sobre `\"` na Task 1, passo 1.
3. Selecionar “JUnit” no cartão de stack da home deve listar o novo case. Coberto pelo teste `finds the business rules case for JUnit` na Task 1, passo 1.
4. “Próximo estudo de caso” do case que deixa de ser o 1º (`motor-socioeconomico-auxilios`) deve apontar para o case seguinte a ele, não para `caseStudies[1]`. Coberto pelo índice calculado no `case-page.test.tsx` (Task 1, passo 1).
5. Rótulos e detalhes do diagrama compacto (quebra em 35 caracteres) e altura do card na grade, em mobile e desktop, temas claro e escuro. Coberto pela verificação visual da Task 2, passo 3.

---

### Task 1: Registrar o novo estudo de caso na camada de dados

**Files:**
- Modify: `src/data/cases.ts` (novo objeto no início do array `caseStudies`)
- Modify: `src/lib/site.ts` (`SITE_LAST_MODIFIED`)
- Modify: `README.md` (linha 7: “6 estudos de caso” → “7 estudos de caso”)
- Test: `tests/data-integrity.test.ts`, `tests/stack-match.test.ts`, `tests/case-page.test.tsx`, `tests/home.test.tsx`

**Interfaces:**
- Consumes: `CaseStudy` (`src/data/types.ts`), `getCaseStudyBySlug`, `findPortfolioMatchesForSkill`, `caseMatchesStackFilter`.
- Produces: slug `regras-negocio-testaveis-sistema-legado` em `caseStudies[0]`.

- [ ] **Step 1: Atualizar os testes para 7 cases**

`tests/data-integrity.test.ts`, no teste dos cases: título “contains 7 unique anonymized case studies…”, `toHaveLength(7)`, lista de slugs começando por `"regras-negocio-testaveis-sistema-legado"` seguida dos 6 atuais na ordem de hoje. Ao final do mesmo teste:

```ts
const regras = getCaseStudyBySlug("regras-negocio-testaveis-sistema-legado");
expect(regras).toBeDefined();
expect(regras?.period).toBe("2026");
expect(regras?.stack).toEqual(
  expect.arrayContaining(["JUnit", "Mockito", "Claude Code"]),
);
expect(regras?.summary).toContain("41 testes unitários");
for (const item of caseStudies) {
  expect(JSON.stringify(item), `aspas retas em ${item.slug}`).not.toContain('\\"');
}
```

`tests/stack-match.test.ts`: `Todos`, `PostgreSQL` e `Java (Java EE, Spring Boot)` passam a esperar 7 (inclusive nos títulos dos testes); as listas esperadas de `Hibernate/JPA` e `JSF/JSP` ganham `"regras-negocio-testaveis-sistema-legado"` na frente. Novo teste:

```ts
it("finds the business rules case for JUnit", () => {
  const result = findPortfolioMatchesForSkill("JUnit", caseStudies, publicProjects);
  expect(result.cases.map((study) => study.slug)).toEqual([
    "regras-negocio-testaveis-sistema-legado",
  ]);
  expect(result.projects).toHaveLength(0);
});
```

`tests/case-page.test.tsx`: `generateStaticParams` espera 7 e `toContain("regras-negocio-testaveis-sistema-legado")`; o laço de renderização das páginas novas inclui esse slug (título do teste atualizado); no teste do próximo case, trocar `caseStudies[1]` por:

```ts
const currentIndex = caseStudies.findIndex(
  (item) => item.slug === "motor-socioeconomico-auxilios",
);
const nextCase = caseStudies[currentIndex + 1];
```

`tests/home.test.tsx`: no teste “renders all 6 direct case links…”, título com 7 e as cinco contagens `toHaveLength(6)` (links, botões “Ver resumo”, diagramas `img`, filtro PostgreSQL e volta ao filtro Todos) passam a 7.

- [ ] **Step 2: Rodar e confirmar a falha**

Run: `npx vitest run tests/data-integrity.test.ts tests/stack-match.test.ts tests/case-page.test.tsx tests/home.test.tsx`
Expected: FAIL — contagens 6 ≠ 7, slug novo ausente e `NEXT_NOT_FOUND` na página nova.

- [ ] **Step 3: Inserir o case no início de `caseStudies` em `src/data/cases.ts`**

Copy fixada pelo spec:

```ts
{
  slug: "regras-negocio-testaveis-sistema-legado",
  domain: "Regras de negócio",
  shortTitle: "Regras de negócio testáveis em sistema legado",
  title: "Regras de negócio explícitas, testáveis e seguras em sistema acadêmico legado",
  summary: "Regras de prazo, de exibição de avisos e de modalidade isoladas e cobertas por 41 testes unitários, com controle de acesso por registro no portal do aluno.",
  context: "Módulos de solicitações acadêmicas, portal do aluno e relatórios de pesquisa em sistema corporativo legado de gestão universitária (ESIG Software).",
  period: "2026",
  role: "Desenvolvedor Full Stack (Java EE, JSF e PostgreSQL)",
  stack: ["Java", "JSF/JSP", "Hibernate/JPA", "PostgreSQL", "SQL", "JUnit", "Mockito", "Claude Code"],
  diagramTitle: "Ciclo do requisito de negócio à regra explícita, testada e protegida",
  diagramSummary: "Requisito em linguagem de negócio, perguntas que ele não responde, regra isolada no domínio, testes de borda e de regressão e proteções contra falhas e acessos indevidos, antes do aceite do cliente.",
  diagramNodes: [
    { label: "Requisito de negócio", detail: "Prazo entre o 3º e o 15º dia, avisos ao aluno e modalidade no relatório" },
    { label: "Perguntas em aberto", detail: "Alteração posterior da análise, prazo de exibição dos avisos e dados legados" },
    { label: "Regra no domínio", detail: "Comparação só de datas e classificação sem dependência de banco" },
    { label: "Testes de borda e regressão", detail: "Limites do prazo, virada de ano, caso real do cliente e entradas nulas" },
    { label: "Proteções e validação", detail: "Falha isolada no portal, checagem de posse (IDOR) e aceite do cliente" },
  ],
  problem: "Requisitos curtos, escritos em linguagem de negócio, deixavam de fora decisões que o código precisava tomar. A segunda chamada de provas deveria ser realizada “entre o 3º e o 15º dia após o deferimento”, mas a regra não dizia de quando contar o prazo se a análise fosse alterada depois, e o sistema aceitava até avaliações agendadas em data retroativa. O portal do aluno precisava avisar sobre mudanças nas solicitações de segunda chamada, com link direto para cada uma, mas a demanda não definia por quanto tempo cada aviso ficaria visível. Em um relatório de pesquisa, a modalidade de cada plano de trabalho tinha de ser derivada das opções marcadas no cadastro, que podiam vir vazias ou com mais de uma modalidade.",
  constraints: "Sistema legado em Java 7, com dependências congeladas e um padrão de customização que isola as alterações específicas da instituição no código de referência. Nenhuma das entregas podia alterar o banco de dados, e a página inicial do portal do aluno, onde os avisos aparecem, tem alto tráfego.",
  solution: "Implementei o prazo no domínio, comparando só datas e validando no servidor; quando a análise é alterada, ele passa a contar da nova data, por decisão com o PO. O caso real relatado pelo cliente virou teste de regressão. Os avisos seguem uma regra de exibição por status, isolada e testada, e, se a consulta falhar, o portal abre com a lista vazia. Como o aviso leva direto à solicitação, o servidor confere se ela pertence ao aluno logado antes de exibir, alterar ou remover (controle de acesso por registro, contra IDOR). No relatório, a regra do cliente (nenhuma ou mais de uma modalidade marcada resulta em “A DEFINIR”) ficou numa classe sem dependência de banco e tolerante a nulos, com as opções agregadas por subconsulta para não duplicar linhas. Usei o Claude Code como agente de apoio, com especificação por demanda e as restrições do projeto em um AGENTS.md.",
  result: "Prazo acadêmico, avisos no portal e relatório de pesquisa em produção após a homologação do cliente, com os casos de borda decididos de forma explícita, documentados e cobertos por testes.",
},
```

- [ ] **Step 4: Atualizar data e README**

`SITE_LAST_MODIFIED = "2026-11-29"` em `src/lib/site.ts`; README linha 7 com “7 estudos de caso”. Formatar com `npx prettier --write src/data/cases.ts tests README.md`.

- [ ] **Step 5: Rodar e confirmar que passa**

Run: `npx vitest run tests/data-integrity.test.ts tests/stack-match.test.ts tests/case-page.test.tsx tests/home.test.tsx`, depois `npm run test`
Expected: PASS em tudo, inclusive `confidentiality`, `pdf` (até 2 páginas) e `curriculo`.

### Task 2: Verificação completa, NDA e revisão visual

**Files:**
- Temporário (gitignored, apagado ao fim): `.superpowers/nda-scan/docs.test.ts`

**Interfaces:**
- Consumes: `assertNoConfidentialContent` de `tests/confidentiality-guard.ts`; o case da Task 1.

- [ ] **Step 1: Tipos, lint, formatação e build**

Run: `npm run typecheck && npm run lint && npm run format:check && npm run build`
Expected: tudo com código 0; o build gera `/cases/regras-negocio-testaveis-sistema-legado` como página estática.

- [ ] **Step 2: Varredura de NDA fora de `src/data`**

Teste avulso que lê o spec, este plano e o texto da mensagem de commit prevista e chama `assertNoConfidentialContent` em cada um. Run: `npx vitest run --dir .superpowers/nda-scan`. Expected: PASS. Apagar a pasta em seguida.

- [ ] **Step 3: Revisão visual no navegador**

`npm run dev` pelo painel do navegador. Conferir: grade de cases em 1280 px (3 + 3 + 1) e 375 px; “Ver resumo” do novo case (etapas do diagrama, “Próximo”); `/cases/regras-negocio-testaveis-sistema-legado` nos temas claro e escuro; seção de destaques em `/curriculo`; “JUnit” no cartão de stack listando o novo case.

- [ ] **Step 4: Mostrar ao Francisco e, com o OK dele, commitar na branch**

```bash
git add src/data/cases.ts src/lib/site.ts README.md tests docs/superpowers
git commit -m "feat: add testable business rules case study"
```

A branch fica no GitHub, fora da `main`, até o checklist de publicação do spec (seção 6).
