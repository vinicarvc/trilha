"use client";

import { useOptimistic, useTransition } from "react";
import { ETAPAS, type Vaga } from "@/lib/vagas";
import { mover } from "./acoes";
import { NOMES } from "./nomes";

export function SeletorEtapa({ vaga }: { vaga: Vaga }) {
  const [etapa, mostrar] = useOptimistic<string>(vaga.etapa);
  const [movendo, iniciar] = useTransition();
  return (
    <select
      aria-label={`Etapa de ${vaga.empresa}`}
      value={etapa}
      disabled={movendo}
      onChange={(e) => {
        const destino = e.target.value;
        iniciar(async () => {
          mostrar(destino);
          await mover(vaga.id, destino);
        });
      }}
      className="seletor"
    >
      {ETAPAS.map((e) => <option key={e} value={e}>{NOMES[e]}</option>)}
    </select>
  );
}
