import { readFile, rename, writeFile } from "node:fs/promises";
import type { Vaga } from "./vagas.ts";

const arquivo = () => process.env.TRILHA_DADOS ?? "dados.local.json";

export async function lerVagas(): Promise<Vaga[]> {
  try {
    return JSON.parse(await readFile(arquivo(), "utf8"));
  } catch (erro) {
    if ((erro as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw erro;
  }
}

let fila: Promise<unknown> = Promise.resolve();

/** Uma alteração por vez, para que duas gravações simultâneas não se percam. */
export function alterarVagas(mudar: (vagas: Vaga[]) => Vaga[]): Promise<void> {
  const vez = fila.then(async () => {
    const novas = mudar(await lerVagas());
    const temporario = `${arquivo()}.tmp`;
    await writeFile(temporario, JSON.stringify(novas, null, 2));
    await rename(temporario, arquivo());
  });
  fila = vez.catch(() => {});
  return vez;
}
