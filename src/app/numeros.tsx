import { ETAPAS, type Resumo } from "@/lib/vagas";
import { NOMES } from "./nomes";

/** Acima disso, a divisão por candidatura cobriria a cor do trecho. */
const MAX_DIVISOES = 24;

export function Numeros({ resumo }: { resumo: Resumo }) {
  if (resumo.total === 0) {
    return (
      <p className="text-lg leading-snug">
        Nenhuma candidatura ainda. Adicione a primeira e o trem parte para a estação dela.
      </p>
    );
  }
  const numeros = [
    ["Candidaturas", resumo.total, "total"],
    ["Em andamento", resumo.emAndamento, "andamento"],
    ["Taxa de entrevista", `${Math.round(resumo.taxa * 100)}%`, "taxa"],
  ] as const;
  return (
    <>
      <dl className="flex flex-wrap justify-between gap-x-6 gap-y-3">
        {numeros.map(([nome, valor, id]) => (
          <div key={id} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-tight">{nome}</dt>
            <dd data-testid={id} className="titulo text-3xl tabular-nums sm:text-4xl">{valor}</dd>
          </div>
        ))}
      </dl>
      <div className="barra" aria-hidden="true">
        {ETAPAS.filter((e) => resumo.porEtapa[e] > 0).map((e) => (
          <span
            key={e}
            data-testid={`trecho-${e}`}
            className={`trecho cor-${e}`}
            style={{
              flexGrow: resumo.porEtapa[e],
              backgroundSize: `${resumo.total > MAX_DIVISOES ? 0 : 100 / resumo.porEtapa[e]}% 100%, auto`,
            }}
          />
        ))}
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {ETAPAS.map((e) => (
          <span key={e} className="flex items-center gap-1.5">
            <i className={`ponto cor-${e}`} aria-hidden="true" />
            {NOMES[e]} {resumo.porEtapa[e]}
          </span>
        ))}
      </p>
    </>
  );
}
