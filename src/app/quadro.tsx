import { ETAPAS, naEtapaDesde, type Vaga } from "@/lib/vagas";
import { Cena } from "./arte/cenas";
import { NOMES } from "./nomes";
import { SeletorEtapa } from "./seletor-etapa";

const dia = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" });

export function Quadro({ vagas, recente }: { vagas: Vaga[]; recente: string | null }) {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {ETAPAS.map((etapa) => {
        const daqui = vagas.filter((v) => v.etapa === etapa);
        return (
          <section key={etapa} aria-labelledby={`etapa-${etapa}`} className="etapa">
            <Cena etapa={etapa} />
            <h2 id={`etapa-${etapa}`} className="titulo px-5 text-2xl">{NOMES[etapa]}</h2>
            {daqui.length === 0 && <p className="px-5 pb-5 pt-1 text-suave">Nenhuma nesta etapa.</p>}
            <ul className="px-5">
              {daqui.map((vaga) => (
                <li key={vaga.id} className={`vaga ${vaga.id === recente ? "vaga-recente" : ""}`}>
                  <p className="text-lg font-semibold leading-tight">{vaga.empresa}</p>
                  <p>{vaga.cargo}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-suave">
                      Desde <time dateTime={naEtapaDesde(vaga)}>{dia.format(new Date(naEtapaDesde(vaga)))}</time>
                    </span>
                    <SeletorEtapa vaga={vaga} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
