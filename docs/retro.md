# Retrospectivas

O que cada entrega ensinou sobre o fluxo. As mais recentes ficam no topo.

## 21/12/2026: novo visual (issue #1, PR #2)

Primeira issue a passar pelo ciclo inteiro. O PR precisou de uma segunda rodada depois que o dono do projeto abriu o app.

### O que funcionou

- As duas revisões independentes acharam defeitos que os testes não pegaram: o foco do teclado se perdia ao mudar a etapa, o título ficava sobre as nuvens em 1024 px e a tela transbordava em 320 px.
- Abrir os prints revelou uma tela ainda em "Carregando…" com o teste verde. O teste passou a exigir que o conteúdo esteja visível.
- Abrir o app para a pessoa antes do merge trouxe os dois problemas mais importantes, descritos abaixo.

### O que melhorar

1. **As referências visuais viraram detalhe.** Foram sete links, mas só o trem no céu se destacava. A issue não dizia o que cada referência mudaria na tela, então a revisão não tinha como cobrar.
   Proposta: em issue com referência visual, um critério de aceite por referência, descrevendo o que a pessoa verá.
2. **A segunda rodada foi para o merge sem nova revisão independente.** Ela mudou bastante código e só passou pelos testes e pela conferência dos prints. O dono foi avisado antes de aprovar. O `/entregar` não diz o que fazer quando chega um pedido depois da revisão.
   Proposta: mudança em `src/` depois da revisão pede outra revisão, só do trecho novo.
3. **O seletor de etapa saiu com a seta colada na borda.** O defeito estava nos prints, mas passou despercebido em imagens da página inteira.
   Proposta: além da página inteira, um print aproximado de cada controle novo ou alterado.

As três propostas mudam instruções dos agentes, que são risco alto. Cada uma precisa de issue própria.
