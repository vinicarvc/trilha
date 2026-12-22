"use client";

import { useEffect, useOptimistic, useRef, useTransition } from "react";
import { ETAPAS, type Vaga } from "@/lib/vagas";
import { mover } from "./acoes";
import { NOMES } from "./nomes";

// Mudar de etapa recria o cartão em outra coluna; o foco do teclado vai junto.
let focarAoMontar: string | null = null;

export function SeletorEtapa({ vaga }: { vaga: Vaga }) {
  const [etapa, mostrar] = useOptimistic<string>(vaga.etapa);
  const [movendo, iniciar] = useTransition();
  const campo = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (focarAoMontar !== vaga.id) return;
    focarAoMontar = null;
    campo.current?.focus({ preventScroll: true });
  }, [vaga.id]);
  return (
    <span className="seletor">
    <select
      ref={campo}
      aria-label={`Etapa de ${vaga.empresa}`}
      value={etapa}
      disabled={movendo}
      onChange={(e) => {
        const destino = e.target.value;
        focarAoMontar = vaga.id;
        iniciar(async () => {
          mostrar(destino);
          await mover(vaga.id, destino);
        });
      }}
    >
      {ETAPAS.map((e) => <option key={e} value={e}>{NOMES[e]}</option>)}
    </select>
      <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.500 1.500 6 6l4.500-4.500" /></svg>
    </span>
  );
}
