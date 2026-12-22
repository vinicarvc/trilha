---
name: entregar
description: Leva uma issue do GitHub até um PR verificado, com evidência e risco declarado.
argument-hint: <número da issue>
disable-model-invocation: true
---

Entregue a issue $ARGUMENTS: uma issue, um worktree, um PR.

As skills citadas abaixo como arquivo só podem ser chamadas pela pessoa. Leia o `SKILL.md` e siga o conteúdo.

1. **Issue.** Leia com `gh issue view`. Os critérios de aceite, os textos de tela e os pontos de teste ("seams") precisam estar decididos nela. Cada referência visual precisa de um critério próprio, que diga o que a pessoa verá na tela por causa dela. Se faltar algum, pergunte tudo de uma vez, registre a resposta na issue e só então siga.
2. **Worktree.** `git fetch origin`, depois `git worktree add ../trilha-issue-<n> -b issue-<n> origin/main` e `npm ci` lá dentro. Trabalhe só nele.
3. **Antes.** Se a tela mudar, `npm run build` e `ISSUE=<n> FASE=antes npm run e2e`.
4. **Implementar.** Siga `.claude/skills/implement/SKILL.md`, que usa `tdd` e `code-review`. O ponto fixo da revisão é `origin/main`. Os pontos de teste já aprovados na issue contam como confirmados. Se houver animação, carregue `animate` antes e siga `.claude/skills/review-animations/SKILL.md` depois.
5. **Verificar.** Siga a skill `verify`, com `ISSUE=<n>`. Abra os prints e confira cada critério com os olhos.
6. **Corrigir.** No máximo duas rodadas entre revisão e correção. Se ainda sobrar problema, pare e relate.
7. **PR.** Siga `file-pr` e `full-stop`, com a descrição no formato de `.github/pull_request_template.md`. Marque só o critério que você viu funcionar. Em "Evidência", declare `Revisado até <sha>`, o último commit que a revisão leu. O risco sai de `git diff --name-only origin/main... | node scripts/risco.mjs`.
8. **Acompanhar.** Siga `babysit-pr` com `--until green`, porque não há bot de revisão neste repositório. Pedido da pessoa com o PR aberto volta ao passo 4, com novas duas rodadas de correção. Toda mudança em `src/` depois do `<sha>` declarado, por pedido ou por correção do CI, passa por nova revisão com esse `<sha>` como ponto fixo; atualize a descrição com o novo. Sem mudança em `src/`, a revisão anterior continua valendo.
9. **Merge.** Só depois do `full-stop`, e só se `autoMerge` for `true` em `fluxo.json`, com risco baixo ou médio: `gh pr merge <número> --squash`. Nos outros casos, entregue o link do PR e diga por que o merge é da pessoa. Bloqueio da trava é resposta final.
10. **Retro.** Siga `.claude/skills/retro/SKILL.md` e anote o resultado em `docs/retro.md`, em PR separado. Erro que apareceu pela segunda vez vira um PR com `.claude/skills/correct/SKILL.md`.
