import { expect, test } from "@playwright/test";
import { foto, fotoDePerto } from "./foto";
import { adicionar, etapa, gravadas, passarDias, semRolagemLateral, tremChegouEm } from "./passos";

test("lembrar do retorno, dispensar e lembrar de novo", async ({ page }) => {
  const cartao = page.getByRole("listitem").filter({ hasText: "Vento Norte" });
  const aviso = cartao.getByText("Hora de dar um retorno");
  const botao = cartao.getByRole("button", { name: "Já fiz" });
  const seletor = page.getByLabel("Etapa de Vento Norte");

  await page.goto("/");
  await adicionar(page, "Vento Norte", "Dev front-end");
  await expect(aviso).toHaveCount(0);

  await passarDias("Vento Norte", 7);
  await page.reload();
  await expect(aviso).toBeVisible();
  const desde = await cartao.locator("time").getAttribute("datetime");
  const taxa = await page.getByTestId("taxa").textContent();
  const parada = (await page.getByTestId("trem").getAttribute("data-parada"))!;
  await tremChegouEm(page, parada);
  await foto(page, "retorno");
  await fotoDePerto(cartao, "lembrete");
  await page.emulateMedia({ colorScheme: "dark" });
  await foto(page, "retorno-escuro");
  await fotoDePerto(cartao, "lembrete-escuro");
  await page.emulateMedia({ colorScheme: "light" });
  for (const width of [320, 1024, 375]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await semRolagemLateral(page)).toBe(true);
    await fotoDePerto(cartao, `lembrete-${width}`);
  }
  await page.setViewportSize({ width: 1280, height: 720 });

  await botao.focus();
  await page.keyboard.press("Enter");
  await expect(aviso).toHaveCount(0);
  await expect(seletor).toBeFocused();
  // O selo some antes da gravação terminar; recarregar só prova algo depois dela.
  await expect.poll(async () => (await gravadas()).find((v) => v.empresa === "Vento Norte")?.retornoEm).toBeTruthy();
  await page.reload();
  await expect(seletor).toBeVisible();
  await expect(aviso).toHaveCount(0);
  await expect(cartao.locator("time")).toHaveAttribute("datetime", desde!);
  await expect(page.getByTestId("taxa")).toHaveText(taxa!);

  await passarDias("Vento Norte", 7);
  await page.reload();
  await expect(aviso).toBeVisible();

  await seletor.selectOption("entrevista");
  await expect(etapa(page, "Entrevista")).toContainText("Vento Norte");
  await expect(aviso).toHaveCount(0);
});
