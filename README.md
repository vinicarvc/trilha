# Trilha

Controle de candidaturas a vagas em Next.js, construído para demonstrar um fluxo de pull request conduzido por agentes de código, com travas verificáveis.

![Tela do Trilha](docs/tela.png)

## O fluxo

```
/grill-with-docs → /to-spec → /to-tickets    a pessoa decide; vira issue no GitHub
/entregar <n>                                 uma issue por vez
  worktree → implement + tdd → code-review    testes antes do código, revisão em contexto separado
  → verify                                    app real no Chrome, prints de antes e depois
  → file-pr → babysit-pr                      PR com evidência, checks acompanhados
  → merge ou pessoa → retro → correct         erro repetido vira checagem automática
```

| Trava | Onde |
|---|---|
| Lint, testes, tipos, build e jornadas no navegador | `npm run verificar`, na máquina e no CI |
| PR sem evidência ou com critério em aberto reprova | `scripts/evidencia.mjs` |
| Risco calculado pelos arquivos alterados | `scripts/risco.mjs` |
| Merge bloqueado em risco alto ou com check falhando | `.claude/hooks/trava-merge.mjs` |
| Animação exige a skill de animação | `.claude/hooks/animacao.mjs` |
| `main` só muda por PR com checks verdes | proteção de branch no GitHub |

O merge automático começa desligado (`fluxo.json`). A ideia é ligar só depois de revisar PRs suficientes para confiar no fluxo.

## Rodar

Precisa de Node 24 ou mais novo e, para as jornadas no navegador, do Google Chrome.

```bash
npm install
```

```bash
npm run dev
```

As candidaturas ficam em `dados.local.json`, fora do Git. O app não tem login e escuta só na própria máquina: não publique como está.

## Limites conhecidos

- Os hooks leem o texto do comando e podem ser contornados. Eles evitam erro, não má-fé.
- O agente usa a conta GitHub da pessoa, então o GitHub não distingue quem fez o merge. A separação de risco alto depende do hook.
- O arquivo de dados aguenta uma pessoa em um processo.

## Resultados

Ainda sem medições. Para cada issue será registrado: passou de primeira, rodadas de revisão, tempo e o que escapou.

## Créditos

O ciclo foi inspirado em um relato público sobre agentes conduzindo pull requests e usa skills de Matt Pocock, Theo, Lauren Tan e Emil Kowalski. Origem e licenças em [`.claude/skills/CREDITOS.md`](.claude/skills/CREDITOS.md).

## Licença

MIT
