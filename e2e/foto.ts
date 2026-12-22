import type { Page } from "@playwright/test";

/** Grava a evidência do PR só quando a issue é informada: ISSUE=12 FASE=antes npm run e2e */
export async function foto(pagina: Page, nome: string) {
  const { ISSUE, FASE = "depois" } = process.env;
  if (ISSUE) await pagina.screenshot({ path: `evidencias/${ISSUE}/${FASE}-${nome}.png`, fullPage: true });
}
