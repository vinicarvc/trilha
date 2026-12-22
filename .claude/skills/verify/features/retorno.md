# Retorno

## Sub-features

Selo na candidatura parada, dispensar o aviso, aviso que volta.

## How to get to it (user POV)

Página inicial (`/`), no cartão de uma candidatura em "Enviado" ou "Entrevista" há 7 dias.

## Driving it with Playwright

Adicione a vaga, use `passarDias` de `e2e/passos.ts` e recarregue. Clique em `Já fiz`. Prova: o selo some, continua fora depois de recarregar e volta após mais 7 dias.

## Gotchas

`passarDias` escreve no arquivo do app. Espere a gravação anterior terminar antes de chamar.
