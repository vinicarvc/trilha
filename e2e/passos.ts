import { readFile, writeFile } from "node:fs/promises";
import { expect, type Page } from "@playwright/test";
import type { Vaga } from "../src/lib/vagas.ts";

export async function adicionar(page: Page, empresa: string, cargo: string) {
  await page.getByLabel("Empresa").fill(empresa);
  await page.getByLabel("Cargo").fill(cargo);
  await page.getByRole("button", { name: "Adicionar" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: empresa })).toBeVisible();
}

export const etapa = (page: Page, nome: string) => page.getByRole("region", { name: nome });

export const semRolagemLateral = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

/** A placa ativa e a locomotiva precisam estar no mesmo lugar, não só no mesmo estado. */
export async function tremChegouEm(page: Page, nome: string) {
  await expect(page.getByTestId("trem")).toHaveAttribute("data-parada", nome.toLowerCase());
  await expect.poll(async () => {
    const placa = await page.locator('.placa[data-ativa="true"]').boundingBox();
    const trem = await page.locator(".trem-desenho").boundingBox();
    return placa && trem ? Math.abs(placa.x + placa.width / 2 - (trem.x + trem.width / 2)) : Infinity;
  }).toBeLessThan(3);
}

const arquivo = () => process.env.TRILHA_E2E_DADOS!;

export async function gravadas(): Promise<Vaga[]> {
  return JSON.parse(await readFile(arquivo(), "utf8"));
}

/** Recua as datas da vaga no arquivo de dados, como se os dias tivessem passado. */
export async function passarDias(empresa: string, dias: number) {
  const recuar = (iso: string) => new Date(Date.parse(iso) - dias * 24 * 60 * 60 * 1000).toISOString();
  const vagas = await gravadas();
  const vaga = vagas.find((v) => v.empresa === empresa)!;
  vaga.historico = vaga.historico.map((h) => ({ ...h, em: recuar(h.em) }));
  if (vaga.retornoEm) vaga.retornoEm = recuar(vaga.retornoEm);
  await writeFile(arquivo(), JSON.stringify(vagas));
}
