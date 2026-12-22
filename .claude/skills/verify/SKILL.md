---
name: verify
description: Prova que o Trilha funciona abrindo o app no navegador como um usuário. Use antes de abrir PR ou quando a tela ou os dados mudarem.
---

Superfície: página web em Next.js. O Playwright dirige o Chrome instalado na máquina.

## Subir

`npm run build` e depois `npm run e2e`. O Playwright sobe o app na porta 3100, espera responder e o encerra no fim. Outra porta: `PORTA_E2E=3200`. O e2e testa o último build, então refaça o build depois de cada mudança.

## Conferir a instância

A porta precisa estar livre: `lsof -i :3100` sem resultado. Se estiver ocupada, use outra porta em vez de encerrar um processo que não é seu.

## Dirigir

Cada jornada é um arquivo em `e2e/`, listado em [features/README.md](features/README.md). Encontre elementos pelo rótulo (`getByLabel`, `getByRole`). Critério de aceite novo pede passo ou jornada nova.

## Evidência

`ISSUE=<n> npm run e2e` grava `evidencias/<n>/depois-<nome>.png`; com `FASE=antes`, o print de antes. Cada controle novo ou alterado (campo, botão, seletor) ganha também um `fotoDePerto` na jornada, que o amplia 4 vezes. Vale como prova:

- o caminho real do usuário, com a ação e o estado que resulta dela;
- o dado gravado: a jornada recarrega a página e confere de novo;
- o print aberto e olhado, além do teste verde; no de perto, confira alinhamento, respiro nas bordas e texto cortado.

## Limpar

Os dados da verificação ficam numa pasta temporária. `dados.local.json` é da pessoa e fica fora de prints e testes. `evidencias/` permanece e vai no PR.

## Tudo junto

`npm run verificar` roda lint, testes, build e jornadas, igual ao CI.
