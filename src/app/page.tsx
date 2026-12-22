import { cache, Suspense } from "react";
import { connection } from "next/server";
import { lerVagas } from "@/lib/armazenamento";
import { mudouAgora, resumir } from "@/lib/vagas";
import { Mascote } from "./arte/ferrovia";
import { Legenda, Linha } from "./linha";
import { NovaVaga } from "./nova-vaga";
import { Numeros } from "./numeros";
import { Quadro } from "./quadro";

const carregar = cache(async () => {
  await connection();
  const vagas = await lerVagas();
  const agora = new Date();
  // Só a vaga que acabou de mudar entra com animação, não a lista toda.
  return { vagas, agora, resumo: resumir(vagas), recente: mudouAgora(vagas, agora) };
});

async function NumerosAtuais() {
  return <Numeros resumo={(await carregar()).resumo} />;
}

async function LinhaAtual() {
  return <Linha parada={(await carregar()).resumo.parada} />;
}

async function LegendaAtual() {
  return <Legenda parada={(await carregar()).resumo.parada} />;
}

async function QuadroAtual() {
  return <Quadro {...await carregar()} />;
}

export default function Pagina() {
  return (
    <div className="palco">
      <header className="quadro">
        <div className="ceu">
        <div className="conteudo grid gap-8 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-12">
          <div>
            <p className="titulo flex items-center gap-2.5 text-xl"><Mascote />Trilha</p>
            <h1 className="titulo mt-6 max-w-[14ch] text-[2rem] leading-[1.05] sm:text-5xl lg:mt-10 lg:text-[clamp(2.75rem,4.7vw,3.75rem)]">
              Onde está cada candidatura
            </h1>
            <NovaVaga />
          </div>
          <div className="vidro lg:self-end">
            <Suspense fallback={<p>Carregando candidaturas…</p>}><NumerosAtuais /></Suspense>
          </div>
        </div>
        <Suspense fallback={<div className="linha" />}><LinhaAtual /></Suspense>
        </div>
        <Suspense fallback={<p className="legenda">Carregando…</p>}><LegendaAtual /></Suspense>
      </header>
      <main className="papel">
        <h2 className="aba titulo">Etapas</h2>
        <div className="folha">
          <Suspense fallback={<p className="text-suave">Carregando etapas…</p>}><QuadroAtual /></Suspense>
        </div>
      </main>
    </div>
  );
}
