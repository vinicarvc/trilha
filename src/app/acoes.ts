"use server";

import { refresh } from "next/cache";
import { alterarVagas } from "@/lib/armazenamento";
import { criarVaga, moverVaga, registrarRetorno } from "@/lib/vagas";

const texto = (dados: FormData, campo: string) => String(dados.get(campo) ?? "");

export async function adicionar(_anterior: string, dados: FormData): Promise<string> {
  let vaga;
  try {
    vaga = criarVaga(texto(dados, "empresa"), texto(dados, "cargo"));
  } catch (erro) {
    return (erro as Error).message;
  }
  await alterarVagas((vagas) => [...vagas, vaga]);
  refresh();
  return "";
}

export async function mover(id: string, etapa: string): Promise<void> {
  await alterarVagas((vagas) => vagas.map((v) => (v.id === id ? moverVaga(v, etapa) : v)));
  refresh();
}

export async function registrar(id: string): Promise<void> {
  await alterarVagas((vagas) => vagas.map((v) => (v.id === id ? registrarRetorno(v) : v)));
  refresh();
}
