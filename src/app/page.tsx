import { cache, Suspense } from "react";
import { connection } from "next/server";
import { lerVagas } from "@/lib/armazenamento";
import { naEtapaDesde, resumir } from "@/lib/vagas";
import { Linha } from "./linha";
import { NovaVaga } from "./nova-vaga";
import { Numeros } from "./numeros";
import { Quadro } from "./quadro";

const carregar = cache(async () => {
  await connection();
  const vagas = await lerVagas();
  // Só o que acabou de mudar entra com animação; recarregar a página não anima a lista.
  const recente = vagas.find((v) => Date.now() - Date.parse(naEtapaDesde(v)) < 2000)?.id ?? null;
  return { vagas, resumo: resumir(vagas), recente };
});

async function NumerosAtuais() {
  return <Numeros {...await carregar()} />;
}

async function LinhaAtual() {
  return <Linha parada={(await carregar()).resumo.parada} />;
}

async function QuadroAtual() {
  return <Quadro {...await carregar()} />;
}

export default function Pagina() {
  return (
    <>
      <header className="ceu">
        <div className="conteudo grid gap-8 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-12">
          <div>
            <p className="titulo text-xl">Trilha</p>
            <h1 className="titulo mt-6 max-w-[14ch] text-4xl leading-[1.05] sm:text-5xl lg:mt-10 lg:text-6xl">
              Onde está cada candidatura
            </h1>
            <NovaVaga />
          </div>
          <div className="vidro lg:self-end">
            <Suspense fallback={<p>Carregando candidaturas…</p>}><NumerosAtuais /></Suspense>
          </div>
        </div>
        <Suspense fallback={<div className="linha" />}><LinhaAtual /></Suspense>
      </header>
      <main className="papel">
        <div className="conteudo py-10 lg:py-14">
          <Suspense fallback={<p className="text-suave">Carregando etapas…</p>}><QuadroAtual /></Suspense>
        </div>
      </main>
    </>
  );
}
