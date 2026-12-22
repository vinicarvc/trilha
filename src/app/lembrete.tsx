"use client";

import { useOptimistic, useTransition } from "react";
import { registrar } from "./acoes";

export function Lembrete({ id, empresa }: { id: string; empresa: string }) {
  const [feito, marcar] = useOptimistic(false);
  const [, iniciar] = useTransition();
  if (feito) return null;
  return (
    <div className="lembrete">
      <span>Hora de dar um retorno</span>
      <button
        aria-label={`Já fiz o retorno para ${empresa}`}
        onClick={(e) => {
          // O botão some com o aviso; o foco fica no mesmo cartão.
          e.currentTarget.closest("li")?.querySelector("select")?.focus({ preventScroll: true });
          iniciar(async () => {
            marcar(true);
            await registrar(id);
          });
        }}
      >
        Já fiz
      </button>
    </div>
  );
}
