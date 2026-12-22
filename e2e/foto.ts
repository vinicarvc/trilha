import type { Page } from "@playwright/test";

/** Grava a evidência do PR só quando a issue é informada: ISSUE=12 FASE=antes npm run e2e */
export async function foto(pagina: Page, nome: string) {
  const { ISSUE, FASE = "depois" } = process.env;
  if (!ISSUE) return;
  // Com a janela na altura da página: a captura "fullPage" repete o topo depois de mudar o tamanho.
  const janela = pagina.viewportSize()!;
  const altura = await pagina.evaluate(() => document.documentElement.scrollHeight);
  await pagina.setViewportSize({ width: janela.width, height: altura });
  await pagina.screenshot({ path: `evidencias/${ISSUE}/${FASE}-${nome}.png` });
  await pagina.setViewportSize(janela);
}
