import { Suspense } from "react";
import { connection } from "next/server";
import { lerVagas } from "@/lib/armazenamento";
import { taxaDeEntrevista } from "@/lib/vagas";
import { NovaVaga } from "./nova-vaga";
import { SeletorEtapa } from "./seletor-etapa";

async function Painel() {
  await connection();
  const vagas = await lerVagas();
  return (
    <>
      <p>
        Taxa de entrevista: <strong data-testid="taxa">{Math.round(taxaDeEntrevista(vagas) * 100)}%</strong>
      </p>
      {vagas.length === 0 && <p className="opacity-70">Nenhuma candidatura ainda. Adicione a primeira acima.</p>}
      <ul className="divide-y divide-current/15">
        {vagas.map((vaga) => (
          <li key={vaga.id} className="flex items-center justify-between gap-4 py-3">
            <span className="min-w-0 break-words">
              <strong>{vaga.empresa}</strong> · {vaga.cargo}
            </span>
            <SeletorEtapa vaga={vaga} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Pagina() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-3xl font-semibold">Trilha</h1>
      <NovaVaga />
      <Suspense fallback={<p className="opacity-70">Carregando candidaturas…</p>}>
        <Painel />
      </Suspense>
    </main>
  );
}
