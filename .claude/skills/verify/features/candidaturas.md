# Candidaturas

## Sub-features

Adicionar vaga, mudar a etapa, ver a taxa de entrevista, estado vazio.

## How to get to it (user POV)

Página inicial (`/`).

## Driving it with Playwright

Preencha `Empresa` e `Cargo`, clique em `Adicionar`. Mude a etapa em `Etapa de <empresa>`. Prova: a taxa muda e a etapa continua igual depois de recarregar.

## Gotchas

O arquivo de dados é um só por execução do e2e. Uma jornada nova que precise da lista vazia tem que rodar antes das outras ou usar empresas com nomes próprios.

Depois de carregar a página, espere `toBeVisible()` antes de conferir valor ou tirar print. O Next envia o conteúdo ainda escondido, então `toHaveValue()` passa enquanto a tela mostra "Carregando".
