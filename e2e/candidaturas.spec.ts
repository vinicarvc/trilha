import { expect, test, type Page } from "@playwright/test";
import { foto, fotoDePerto } from "./foto";

async function adicionar(page: Page, empresa: string, cargo: string) {
  await page.getByLabel("Empresa").fill(empresa);
  await page.getByLabel("Cargo").fill(cargo);
  await page.getByRole("button", { name: "Adicionar" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: empresa })).toBeVisible();
}

const etapa = (page: Page, nome: string) => page.getByRole("region", { name: nome });
const semRolagemLateral = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

/** A placa ativa e a locomotiva precisam estar no mesmo lugar, não só no mesmo estado. */
async function tremChegouEm(page: Page, nome: string) {
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", nome.toLowerCase());
  await expect.poll(async () => {
    const placa = await page.locator('.placa[data-ativa="true"]').boundingBox();
    const trem = await page.locator(".trem-desenho").boundingBox();
    return placa && trem ? Math.abs(placa.x + placa.width / 2 - (trem.x + trem.width / 2)) : Infinity;
  }).toBeLessThan(3);
}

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
  await tremChegouEm(page, "Enviado");

  await page.getByLabel("Etapa de Acme").selectOption("entrevista");
  await expect(etapa(page, "Entrevista")).toContainText("Acme");
  await expect(etapa(page, "Enviado")).not.toContainText("Acme");
  await expect(page.getByTestId("taxa")).toHaveText("100%");
  await expect(page.getByLabel("Etapa de Acme")).toBeFocused();
  await tremChegouEm(page, "Entrevista");

  await page.setViewportSize({ width: 320, height: 700 });
  expect(await semRolagemLateral(page)).toBe(true);
  // O topo recorta o que sobra, então cada número é conferido contra o cartão.
  const vazou = await page.locator(".vidro").evaluate((cartao) => {
    const limite = cartao.getBoundingClientRect().right;
    return [...cartao.querySelectorAll("*")].some((el) => el.getBoundingClientRect().right > limite || el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0);
  });
  expect(vazou).toBe(false);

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
  await tremChegouEm(page, "Proposta");
  await expect(page.locator('.azulejo[data-etapa="enviado"]')).toHaveCount(2);
  await expect(page.locator('.azulejo[data-etapa="vazio"]')).toHaveCount(19);
  await expect(page.getByText("Sua candidatura mais adiantada está em proposta.")).toBeVisible();
  await page.mouse.click(5, 5); // tira o foco antes do print
  await foto(page, "candidaturas");
  await fotoDePerto(page.getByLabel("Etapa de Lumen Energia"), "seletor");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(22, 29, 48)");
  await foto(page, "escuro");
  await page.emulateMedia({ colorScheme: "light" });
  await page.setViewportSize({ width: 1024, height: 768 });
  await foto(page, "notebook");
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await semRolagemLateral(page)).toBe(true);
  await tremChegouEm(page, "Proposta");
  await foto(page, "celular");
  await fotoDePerto(page.getByRole("button", { name: "Adicionar" }), "botao-celular");
  expect(await page.evaluate(() => innerWidth)).toBe(375);
});

test("com menos movimento, o trem já aparece parado", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const percurso = page.getByTestId("trem").locator(".percurso");
  await expect(percurso).toBeVisible();
  expect(await percurso.evaluate((el) => el.getAnimations().length)).toBe(0);
  await expect(percurso).toHaveCSS("transition-property", "none");
});
