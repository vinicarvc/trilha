"use client";

import { useActionState } from "react";
import { adicionar } from "./acoes";

const campo = "min-w-0 flex-1 rounded border border-current/25 bg-transparent px-3 py-2";

export function NovaVaga() {
  const [erro, acao, enviando] = useActionState(adicionar, "");
  return (
    <form action={acao} className="flex flex-wrap gap-2">
      <input name="empresa" aria-label="Empresa" placeholder="Empresa" required className={campo} />
      <input name="cargo" aria-label="Cargo" placeholder="Cargo" required className={campo} />
      <button disabled={enviando} className="rounded bg-foreground px-4 py-2 text-background disabled:opacity-50">
        Adicionar
      </button>
      {erro && <p role="alert" className="w-full text-red-600 dark:text-red-400">{erro}</p>}
    </form>
  );
}
