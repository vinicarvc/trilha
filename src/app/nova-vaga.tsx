"use client";

import { useActionState } from "react";
import { adicionar } from "./acoes";

export function NovaVaga() {
  const [erro, acao, enviando] = useActionState(adicionar, "");
  return (
    <form action={acao} className="mt-7 flex max-w-xl flex-wrap gap-2">
      <input name="empresa" aria-label="Empresa" placeholder="Empresa" autoComplete="off" required className="campo" />
      <input name="cargo" aria-label="Cargo" placeholder="Cargo" autoComplete="off" required className="campo" />
      <button disabled={enviando} className="botao">Adicionar</button>
      {erro && <p role="alert" className="w-full rounded-md bg-white px-3 py-2 text-[#a62c1c]">{erro}</p>}
    </form>
  );
}
