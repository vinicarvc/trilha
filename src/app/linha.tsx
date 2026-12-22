import type { Parada } from "@/lib/vagas";
import { Colinas, Trem, Viaduto } from "./arte/ferrovia";
import { NOMES } from "./nomes";

const ESTACOES: Parada[] = ["enviado", "entrevista", "proposta"];

/** O trem no viaduto, parado na etapa da candidatura ativa mais adiantada. */
export function Linha({ parada }: { parada: Parada | null }) {
  return (
    <div className="linha" data-testid="trem" data-parada={parada ?? "partida"}>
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

export function Legenda({ parada }: { parada: Parada | null }) {
  return (
    <p className="legenda">
      {parada ? <>Sua candidatura mais adiantada está em <strong>{NOMES[parada].toLowerCase()}</strong>.</> : "Nenhuma candidatura em andamento."}
    </p>
  );
}
