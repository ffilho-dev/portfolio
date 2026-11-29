# Novo estudo de caso — Regras de negócio explícitas, testáveis e seguras

**Data:** 2026-11-29
**Tamanho:** mudança pequena (conteúdo e testes, sem componentes novos)
**Branch:** `content/case-regras-de-negocio` (publicada no GitHub; o merge na `main` só acontece quando as entregas estiverem em produção)

---

## 1. Intenção e porquê

Adicionar um 7º estudo de caso com duas entregas de 2026 em sistema acadêmico legado (Java 7), contadas como um caso só: transformar requisitos escritos em linguagem de negócio em comportamento explícito, testável e seguro.

Para vagas Full Stack, o case mostra raciocínio de engenharia que os outros seis não mostram de forma direta: perguntas que o requisito não responde, onde a regra deve morar, testes de borda e regressão, isolamento de falhas, controle de acesso a registros por link direto e uso estruturado de agente de IA com decisão humana.

As entregas estão em teste com o cliente. Por decisão de Francisco, o case é preparado agora e publicado somente depois que as entregas estiverem em produção, para que o resultado possa afirmar produção sem ferir a fidelidade factual.

## 2. Objetivos, não-objetivos e anti-objetivos

### Objetivos

- Novo registro em `src/data/cases.ts`, na 1ª posição da lista (mais recente), refletido automaticamente na home, em `/cases/[slug]`, na busca (`CommandMenu`), no cartão de stack, no currículo web, no PDF, no `sitemap.xml` e no JSON-LD.
- `/curriculo.pdf` em até 2 páginas A4. Medição feita com um 7º case de tamanho realista: a 2ª página termina em ~625 pt de ~804 pt úteis.
- Pedido de Francisco (2026-11-29): o currículo web e o PDF mostram só os 6 cases mais recentes (`getResumeCaseStudies` em `src/data/cases.ts`), ordenados pelo ano final do período, depois pelo inicial, com empate decidido pela ordem da home; a seleção aparece na ordem da home. Com 7 cases, sai “Fluxos de pesquisa, extensão, bolsas e curricularização”. A home, as páginas dos cases, a busca e o sitemap continuam com todos.
- Testes com contagem fixa atualizados de 6 para 7 cases, mais um teste de renderização da nova página.
- `SITE_LAST_MODIFIED` atualizado (e atualizado de novo no dia da publicação).

### Não-objetivos

- Não alterar componentes, layout, os rótulos “em produção” do conjunto nem o conteúdo dos 6 cases atuais.
- Não destacar visualmente o novo card (a grade de 3 colunas fica 3 + 3 + 1 no desktop; os filtros de stack já produzem linhas incompletas).

### Anti-objetivos

- Publicar antes de as entregas estarem em produção.
- Qualquer nome ou sigla de instituição, nome de sistema, número de OS ou chamado, chave de tarefa, ID de registro, usuário, nome de componente curricular, dado de cliente ou URL interna — no site, nos testes, neste spec, no plano e nas mensagens de commit. O repositório é público.
- Siglas de programas de bolsa: a modalidade é descrita de forma genérica (iniciação científica, tecnológica ou ações afirmativas).
- Descrever falhas de segurança de sistemas do cliente. Controles de acesso são descritos apenas como controles.
- Apresentar como “pergunta em aberto” algo que o requisito ou o cliente já definia. Regras que vieram da demanda ou do cliente (comparar só datas; “A DEFINIR” para nenhuma ou mais de uma modalidade) aparecem como regras recebidas.
- Métricas não documentadas. “41 testes unitários” foi contado nas branches de origem (13 + 2 testes da regra de prazo, 10 da regra de exibição dos avisos e 16 da regra de modalidade).

## 3. Restrições

- `AGENTS.md`: 100% PT-BR, aspas tipográficas (“”), sem anti-padrões visuais, fidelidade factual, `SITE_LAST_MODIFIED` atualizado ao mexer em conteúdo.
- Limites de `tests/data-integrity.test.ts`: `shortTitle` ≤ 48 caracteres, exatamente 5 nós no diagrama, rótulo de nó ≤ 40, detalhe de nó ≤ 90, stack com 3 ou mais itens.
- Guardas de `tests/confidentiality.test.ts` e `tests/pdf.test.ts` (padrões proibidos e hashes de siglas bloqueadas).

## 4. Abordagens consideradas

| Abordagem | Trade-offs | Decisão |
|---|---|---|
| **1. Um registro novo na camada de dados** | A camada tipada já alimenta todas as superfícies; nenhuma mudança de componente. | **Escolhida.** |
| 2. Dois cases separados (uma entrega cada) | Duplica a tese e alonga a home; o pedido foi de um caso só. | Descartada. |
| 3. Absorver nos cases de pesquisa e de sustentação | Dilui a tese e mistura entrega ainda não publicada com textos que afirmam produção. | Descartada. |

## 5. Conteúdo aprovado

- **slug:** `regras-negocio-testaveis-sistema-legado`
- **domain:** Regras de negócio
- **shortTitle:** Regras de negócio testáveis em sistema legado
- **title:** Regras de negócio explícitas, testáveis e seguras em sistema acadêmico legado
- **period:** 2026
- **role:** Desenvolvedor Full Stack (Java EE, JSF e PostgreSQL)
- **stack:** Java, JSF/JSP, Hibernate/JPA, PostgreSQL, SQL, JUnit, Mockito, Claude Code
- **summary:** regras de prazo, de exibição de avisos e de modalidade isoladas e cobertas por 41 testes unitários, com controle de acesso por registro no portal do aluno. No máximo 160 caracteres, porque também é a meta description; a contagem de testes se refere só às três regras.
- **diagrama (processo, com precedente no case de sustentação):** requisito de negócio → perguntas em aberto → regra no domínio → testes de borda e regressão → proteções e validação.
- **problem:** prazo “entre o 3º e o 15º dia após o deferimento” sem resposta para alterações posteriores da análise, com avaliações aceitas em data retroativa; avisos de segunda chamada no portal com link direto e sem prazo de exibição definido; modalidade de planos derivada de opções que podem vir vazias ou com mais de uma modalidade.
- **perguntas em aberto (nó 2):** só decisões registradas como do PO ou do desenvolvedor — referência do prazo na alteração da análise, tempo de exibição de cada aviso por status e dados legados.
- **constraints:** Java 7, dependências congeladas, padrão de customização que isola alterações específicas da instituição no código de referência, sem alterações de banco e página inicial do portal entre as de maior tráfego.
- **solution (no máximo 900 caracteres):** prazo no domínio comparando só datas e validado no servidor, contando da nova data quando a análise é alterada (decisão com o PO); caso real do cliente como teste de regressão; regra de exibição dos avisos por status, isolada e testada, com lista vazia se a consulta falhar; conferência de posse antes de exibir, alterar ou remover, descrita como controle de acesso por registro; regra do cliente para a modalidade em classe sem dependência de banco, tolerante a nulos, com opções agregadas por subconsulta para não duplicar linhas; Claude Code como agente de apoio, com especificação por demanda e as restrições do projeto em um AGENTS.md.
- **result:** escrito para o momento da publicação (em produção após a homologação do cliente), sem repetir a contagem de testes do resumo.

A redação final de cada campo fica no plano de implementação.

## 6. Publicação (checklist antes do merge na `main`)

0. A branch foi publicada no GitHub por decisão de Francisco, para guardar o trabalho até a publicação. Antes do item 1, não fazer merge na `main`, nem local nem por PR: o repositório é público e a `main` é o que vai para o ar. Se a Vercel gerar preview público para branches, esse preview mostra o case antes da hora.
1. Confirmar que as duas entregas estão em produção e que a homologação não mudou nenhuma regra descrita; se mudou, revisar o texto. Se só uma chegou à produção, não publicar, ou reescrever o case para tratar só dela.
2. Reconferir a contagem de testes unitários nas branches de origem (o teste de `data-integrity` exige o mesmo número no resumo).
3. Atualizar `SITE_LAST_MODIFIED` para a data da publicação.
4. Se qualquer texto mudar, refazer a varredura de NDA avulsa em spec, plano, README, testes e mensagem de commit; o teste automático só cobre `src/data` e o PDF.
5. Rebase na `main`, `npm run test`, `npm run typecheck`, `npm run lint` e `npm run build`; então merge e push.
