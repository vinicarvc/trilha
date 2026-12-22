import { expect, test } from "@playwright/test";
import { foto } from "./foto";

test("adicionar uma vaga e levar até a entrevista", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Nenhuma candidatura ainda")).toBeVisible();

  await page.getByLabel("Empresa").fill("Acme");
  await page.getByLabel("Cargo").fill("Dev");
  await page.getByRole("button", { name: "Adicionar" }).click();
  await expect(page.getByRole("listitem")).toContainText("Acme");
  await expect(page.getByTestId("taxa")).toHaveText("0%");

  await page.getByLabel("Etapa de Acme").selectOption("entrevista");
  await expect(page.getByTestId("taxa")).toHaveText("100%");

  await page.reload();
  // O Next envia o conteúdo escondido antes de exibi-lo; só vale o que a pessoa vê.
  await expect(page.getByLabel("Etapa de Acme")).toBeVisible();
  await expect(page.getByLabel("Etapa de Acme")).toHaveValue("entrevista");
  await foto(page, "candidaturas");
});
