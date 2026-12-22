import { diaCurto, ETAPAS, naEtapaDesde, pedeRetorno, type Vaga } from "@/lib/vagas";
import { Cena } from "./arte/cenas";
import { Lembrete } from "./lembrete";
import { NOMES } from "./nomes";
import { SeletorEtapa } from "./seletor-etapa";

export function Quadro({ vagas, agora, recente }: { vagas: Vaga[]; agora: Date; recente: string | null }) {
  return (
    <div className="grid items-start gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">
      {ETAPAS.map((etapa) => {
        const daqui = vagas.filter((v) => v.etapa === etapa);
        return (
          <section key={etapa} aria-labelledby={`etapa-${etapa}`} className={`etapa etapa-${etapa}`}>
            <Cena etapa={etapa} quantidade={daqui.length} />
            <h3 id={`etapa-${etapa}`} className="titulo px-4 pt-4 text-2xl">
              {NOMES[etapa]}
              <span className="sr-only">, {daqui.length} {daqui.length === 1 ? "candidatura" : "candidaturas"}</span>
            </h3>
            {daqui.length === 0 && <p className="px-4 pb-4 pt-1 text-suave">Nenhuma nesta etapa.</p>}
            <ul className="px-4">
              {daqui.map((vaga) => (
                <li key={vaga.id} className={`vaga ${vaga.id === recente ? "vaga-recente" : ""}`}>
                  <p className="text-lg font-semibold leading-tight">{vaga.empresa}</p>
                  <p>{vaga.cargo}</p>
                  {pedeRetorno(vaga, agora) && <Lembrete id={vaga.id} empresa={vaga.empresa} />}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-suave">
                      Desde <time dateTime={naEtapaDesde(vaga)}>{diaCurto(naEtapaDesde(vaga), agora)}</time>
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
