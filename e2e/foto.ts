import { mkdir, writeFile } from "node:fs/promises";
import type { Locator, Page } from "@playwright/test";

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

/** Um controle de perto: na página inteira, defeito de poucos pixels passa despercebido. */
export async function fotoDePerto(controle: Locator, nome: string) {
  const { ISSUE, FASE = "depois" } = process.env;
  if (!ISSUE) return;
  await controle.scrollIntoViewIfNeeded();
  const caixa = (await controle.boundingBox())!;
  const pagina = controle.page();
  const rolagem = await pagina.evaluate(() => ({ x: scrollX, y: scrollY }));
  const margem = 16;
  // Pelo protocolo do Chrome, a ampliação redesenha a tela em vez de esticar a imagem.
  const chrome = await pagina.context().newCDPSession(pagina);
  // Sessão nova não herda o tamanho emulado: abaixo de 500 px, a página alargaria no meio da captura.
  const janela = pagina.viewportSize()!;
  await chrome.send("Emulation.setDeviceMetricsOverride", { ...janela, deviceScaleFactor: 1, mobile: false });
  const { data } = await chrome.send("Page.captureScreenshot", {
    clip: {
      x: caixa.x + rolagem.x - margem,
      y: caixa.y + rolagem.y - margem,
      width: caixa.width + 2 * margem,
      height: caixa.height + 2 * margem,
      scale: 4,
    },
  });
  await chrome.detach();
  // O Playwright ignora um tamanho igual ao atual, por isso a troca de ida e volta.
  await pagina.setViewportSize({ ...janela, height: janela.height + 1 });
  await pagina.setViewportSize(janela);
  await mkdir(`evidencias/${ISSUE}`, { recursive: true });
  await writeFile(`evidencias/${ISSUE}/${FASE}-${nome}.png`, Buffer.from(data, "base64"));
}
