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
      className="seletor"
    >
      {ETAPAS.map((e) => <option key={e} value={e}>{NOMES[e]}</option>)}
    </select>
  );
}
