import { expect, test, type Page } from "@playwright/test";
import { foto } from "./foto";

async function adicionar(page: Page, empresa: string, cargo: string) {
  await page.getByLabel("Empresa").fill(empresa);
  await page.getByLabel("Cargo").fill(cargo);
  await page.getByRole("button", { name: "Adicionar" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: empresa })).toBeVisible();
}

const etapa = (page: Page, nome: string) => page.getByRole("region", { name: nome });
const semRolagemLateral = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test.describe.configure({ mode: "serial" });

test("adicionar uma vaga e levar até a entrevista", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Nenhuma candidatura ainda")).toBeVisible();
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", "partida");
  await foto(page, "vazio");

  await adicionar(page, "Acme", "Dev");
  await expect(etapa(page, "Enviado")).toContainText("Acme");
  await expect(etapa(page, "Enviado")).toContainText("Desde");
  await expect(page.getByTestId("taxa")).toHaveText("0%");
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", "enviado");

  await page.getByLabel("Etapa de Acme").selectOption("entrevista");
  await expect(etapa(page, "Entrevista")).toContainText("Acme");
  await expect(etapa(page, "Enviado")).not.toContainText("Acme");
  await expect(page.getByTestId("taxa")).toHaveText("100%");
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", "entrevista");

  await page.reload();
  // O Next envia o conteúdo escondido antes de exibi-lo; só vale o que a pessoa vê.
  await expect(page.getByLabel("Etapa de Acme")).toBeVisible();
  await expect(page.getByLabel("Etapa de Acme")).toHaveValue("entrevista");
});

test("quadro cheio, no computador e no celular", async ({ page }) => {
  await page.goto("/");
  for (const [empresa, cargo, destino] of [
    ["Lumen Energia", "Front-end pleno", ""],
    ["Porto Digital", "Engenheira de software", ""],
    ["Mirante", "Full stack", "proposta"],
    ["Casa Verde", "Dev React", "recusado"],
  ]) {
    await adicionar(page, empresa, cargo);
    if (destino) await page.getByLabel(`Etapa de ${empresa}`).selectOption(destino);
  }
  await expect(etapa(page, "Proposta")).toContainText("Mirante");
  await expect(etapa(page, "Recusado")).toContainText("Casa Verde");
  await expect(page.getByTestId("total")).toHaveText("5");
  await expect(page.getByTestId("andamento")).toHaveText("4");
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", "proposta");

  await page.waitForTimeout(1600); // o trem termina de chegar antes do print
  await foto(page, "candidaturas");
  await page.emulateMedia({ colorScheme: "dark" });
  await foto(page, "escuro");
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await semRolagemLateral(page)).toBe(true);
  await page.emulateMedia({ colorScheme: "light" });
  // A captura de página inteira repete o topo depois de trocar o tamanho; a janela alta evita isso.
  const altura = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 375, height: altura });
  await foto(page, "celular");
});

test("com menos movimento, o trem já aparece parado", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const percurso = page.getByTestId("trem").locator(".percurso");
  await expect(percurso).toBeVisible();
  expect(await percurso.evaluate((el) => el.getAnimations().length)).toBe(0);
  await expect(percurso).toHaveCSS("transition-property", "none");
});
