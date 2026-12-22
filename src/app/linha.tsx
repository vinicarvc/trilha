import type { Parada } from "@/lib/vagas";
import { Colinas, Trem, Viaduto } from "./arte/ferrovia";
import { NOMES } from "./nomes";

const ESTACOES: Parada[] = ["enviado", "entrevista", "proposta"];

/** O trem no viaduto, parado na etapa da candidatura ativa mais adiantada. */
export function Linha({ parada }: { parada: Parada | null }) {
  return (
    <div className="linha" data-testid="trem" data-parada={parada ?? "partida"}>
      <p className="sr-only">
        {parada ? `Sua candidatura mais adiantada está em ${NOMES[parada].toLowerCase()}.` : "Nenhuma candidatura em andamento."}
      </p>
      <Colinas />
      {ESTACOES.map((e) => (
        <span key={e} aria-hidden="true" className={`placa placa-${e}`} data-ativa={e === parada}>
          {NOMES[e]}
        </span>
      ))}
      <div className="percurso"><Trem /></div>
      <Viaduto />
    </div>
  );
}
