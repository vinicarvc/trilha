import type { ReactNode } from "react";
import type { Etapa } from "@/lib/vagas";

const U = 15;
/** Projeção isométrica: x desce para a direita, y desce para a esquerda, z sobe. */
const ponto = (x: number, y: number, z = 0) =>
  `${(150 + (x - y) * 0.866 * U).toFixed(1)},${(88 + (x + y) * 0.5 * U - z * U).toFixed(1)}`;
const face = (...pontos: [number, number, number?][]) => pontos.map((p) => ponto(...p)).join(" ");

type Tons = [topo: string, esquerda: string, direita: string];
const BRANCO: Tons = ["#ffffff", "#dfe7f2", "#b9c7dc"];
const AZUL: Tons = ["#5b93f0", "#2f67d0", "#1f4aa3"];
const VERMELHO: Tons = ["#f0705a", "#d8432f", "#a62c1c"];
const MADEIRA: Tons = ["#e3b06f", "#c48a48", "#99652f"];
const ESCURO: Tons = ["#4b5872", "#333e55", "#232c3f"];

function Caixa({ em: [x, y, z = 0], de: [l, p, a], tons: [topo, esquerda, direita] }: {
  em: [number, number, number?]; de: [number, number, number]; tons: Tons;
}) {
  return (
    <>
      <polygon points={face([x, y + p, z], [x + l, y + p, z], [x + l, y + p, z + a], [x, y + p, z + a])} fill={esquerda} />
      <polygon points={face([x + l, y, z], [x + l, y + p, z], [x + l, y + p, z + a], [x + l, y, z + a])} fill={direita} />
      <polygon points={face([x, y, z + a], [x + l, y, z + a], [x + l, y + p, z + a], [x, y + p, z + a])} fill={topo} />
    </>
  );
}

function Chao({ em: [x, y], de: [l, p], cor }: { em: [number, number]; de: [number, number]; cor: string }) {
  return <polygon points={face([x, y], [x + l, y], [x + l, y + p], [x, y + p])} fill={cor} stroke="none" />;
}

function Sombra({ em: [x, y], de: [l, p] }: { em: [number, number]; de: [number, number] }) {
  return <polygon points={face([x, y], [x + l, y], [x + l, y + p], [x, y + p])} fill="#12351f" opacity=".28" stroke="none" />;
}

function Arvore({ em: [x, y], r = 15 }: { em: [number, number]; r?: number }) {
  const [px, py] = ponto(x, y).split(",").map(Number);
  return (
    <g>
      <ellipse cx={px + 8} cy={py + 2} rx={r} ry={r * 0.4} fill="#12351f" opacity=".28" stroke="none" />
      <path d={`M${px - 2.500} ${py}v${-r * 1.2}h5v${r * 1.200}z`} fill="#f3ead9" />
      <path
        d={`M${px - r} ${py - r * 1.6}a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.5}-${r * 0.95}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 1.15} 0a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.35} ${r * 0.95}a${r * 0.6} ${r * 0.6} 0 0 1-${r * 0.75} ${r * 0.75}h-${r * 0.75}a${r * 0.55} ${r * 0.55} 0 0 1-${r * 0.5}-${r * 0.75}z`}
        fill="#4fa35c"
      />
    </g>
  );
}

// Tufos em posições fixas: o mesmo desenho no servidor e no navegador.
const TUFOS = Array.from({ length: 110 }, (_, i) => {
  const x = (i * 73.7) % 300, y = (i * 41.3 + ((i * i) % 17)) % 200;
  return `M${x.toFixed(1)} ${y.toFixed(1)}l1.500-5M${(x + 3).toFixed(1)} ${y.toFixed(1)}l2.500-4`;
}).join("");

const CHAO: Record<Etapa, ReactNode> = {
  enviado: <Chao em={[-1.700, -1.700]} de={[4.400, 4.400]} cor="var(--calcada)" />,
  entrevista: <Chao em={[-3.400, -3]} de={[6.800, 6.400]} cor="var(--calcada)" />,
  proposta: <Chao em={[-2.800, -2.400]} de={[6.200, 5.800]} cor="var(--calcada)" />,
  recusado: (
    <>
      <Chao em={[-16, -1.700]} de={[34, 3.600]} cor="var(--asfalto)" />
      {[-10, -7, -4].map((x) => <Chao key={x} em={[x, 0]} de={[1.400, 0.220]} cor="#fff" />)}
    </>
  ),
};

const CENAS: Record<Etapa, ReactNode> = {
  // Caixa de correio com uma carta saindo.
  enviado: (
    <>
      <Arvore em={[-5, -1]} r={19} />
      <Sombra em={[0.900, -0.800]} de={[3, 1.800]} />
      <Caixa em={[-0.800, -0.800]} de={[1.8, 1.800, 0.500]} tons={ESCURO} />
      <Caixa em={[-1, -1, 0.500]} de={[2.200, 2.200, 3.100]} tons={AZUL} />
      <Caixa em={[-1.200, -1.200, 3.600]} de={[2.600, 2.600, 0.450]} tons={BRANCO} />
      <polygon points={face([-0.600, 1.200, 2.700], [0.800, 1.200, 2.700], [0.800, 1.200, 3.050], [-0.600, 1.200, 3.050])} fill="#1b2430" />
      <polygon points={face([-0.450, 1.200, 2.850], [0.650, 1.200, 2.850], [0.650, 2.100, 2.350], [-0.450, 2.100, 2.350])} fill="#fff" />
      <polyline points={face([-0.450, 1.200, 2.850], [0.100, 1.750, 2.550], [0.650, 1.200, 2.850])} fill="none" />
      <Arvore em={[4.600, -2.200]} r={13} />
    </>
  ),
  // Mesa com duas cadeiras e um notebook aberto.
  entrevista: (
    <>
      <Sombra em={[-1.300, -0.900]} de={[3.600, 2.800]} />
      <Caixa em={[-0.600, -2.600]} de={[1.200, 1.200, 1]} tons={AZUL} />
      <Caixa em={[-0.600, -2.800, 1]} de={[1.200, 0.250, 1.500]} tons={AZUL} />
      <Caixa em={[-1.500, -0.900]} de={[0.300, 0.300, 1.500]} tons={MADEIRA} />
      <Caixa em={[1.200, -0.900]} de={[0.300, 0.300, 1.500]} tons={MADEIRA} />
      <Caixa em={[-1.500, 0.700]} de={[0.300, 0.300, 1.500]} tons={MADEIRA} />
      <Caixa em={[1.200, 0.700]} de={[0.300, 0.300, 1.500]} tons={MADEIRA} />
      <Caixa em={[-1.700, -1.100, 1.500]} de={[3.400, 2.300, 0.300]} tons={MADEIRA} />
      <Caixa em={[-0.700, -0.700, 1.800]} de={[1.400, 0.120, 1]} tons={ESCURO} />
      <Caixa em={[-0.700, -0.550, 1.800]} de={[1.400, 0.900, 0.100]} tons={BRANCO} />
      <Caixa em={[-0.600, 2]} de={[1.200, 1.200, 1]} tons={VERMELHO} />
      <Caixa em={[-0.600, 3.100, 1]} de={[1.200, 0.250, 1.500]} tons={VERMELHO} />
      <Arvore em={[-5.600, -1.500]} r={16} />
      <Arvore em={[5, -2.600]} r={14} />
    </>
  ),
  // A estação de chegada, com a bandeira verde.
  proposta: (
    <>
      <Sombra em={[2, -1.800]} de={[1.400, 3.600]} />
      <Arvore em={[-5.200, -1.600]} r={18} />
      <polygon points={face([-2, 1.800, 0], [2, 1.800, 0], [2, 1.800, 2.200], [-2, 1.800, 2.200])} fill={BRANCO[1]} />
      <polygon points={face([2, -1.800, 0], [2, 1.800, 0], [2, 1.800, 2.200], [2, 0, 3.700], [2, -1.800, 2.200])} fill={BRANCO[2]} />
      <polygon points={face([-2.300, 2.100, 1.950], [2.300, 2.100, 1.950], [2.300, 0, 3.750], [-2.300, 0, 3.750])} fill={VERMELHO[0]} />
      <polygon points={face([2.300, 2.100, 1.950], [2.300, 0, 3.750], [2.300, -2.100, 1.950], [2.300, -2, 1.800], [2.300, 0, 3.500], [2.300, 2, 1.800])} fill={VERMELHO[2]} />
      <polygon points={face([-1.500, 1.800, 0], [-0.500, 1.800, 0], [-0.500, 1.800, 1.500], [-1.500, 1.800, 1.500])} fill={AZUL[1]} />
      <polygon points={face([0.300, 1.800, 0.700], [1.400, 1.800, 0.700], [1.400, 1.800, 1.500], [0.300, 1.800, 1.500])} fill="#ffd98a" />
      <polygon points={face([2, -0.600, 0.700], [2, 0.600, 0.700], [2, 0.600, 1.600], [2, -0.600, 1.600])} fill="#ffd98a" />
      <Caixa em={[3.600, -2.600]} de={[0.180, 0.180, 5]} tons={BRANCO} />
      <polygon points={face([3.700, -2.500, 5], [6, -2.500, 5], [5.500, -2.500, 4.400], [6, -2.500, 3.800], [3.700, -2.500, 3.800])} fill="#2f9e5b" />
    </>
  ),
  // Cancela fechada sobre a estrada.
  recusado: (
    <>
      <Arvore em={[-3.400, -4.400]} r={15} />
      <Caixa em={[-0.300, -2.900]} de={[0.800, 0.800, 2.300]} tons={ESCURO} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Caixa key={i} em={[0, -2.100 + i, 1.700]} de={[0.280, 1, 0.420]} tons={i % 2 ? BRANCO : VERMELHO} />
      ))}
      <Caixa em={[-0.100, 2.800]} de={[0.480, 0.480, 1.700]} tons={BRANCO} />
      <Arvore em={[4.600, -3.600]} r={12} />
    </>
  ),
};

/** Onde a quantidade é pintada: na grama ou, no recusado, sobre a pista. */
const PINTURA: Record<Etapa, { x: number; y: number; corpo: number }> = {
  enviado: { x: 0.200, y: 7.700, corpo: 78 },
  entrevista: { x: 0.200, y: 8.200, corpo: 78 },
  proposta: { x: 0.200, y: 8.200, corpo: 78 },
  recusado: { x: 2.600, y: 1.500, corpo: 58 },
};

export function Cena({ etapa, quantidade }: { etapa: Etapa; quantidade: number }) {
  const { x, y, corpo } = PINTURA[etapa];
  // Cada algarismo a mais recua o início, para o número não sair do quadro.
  const [px, py] = ponto(x - (String(quantidade).length - 1) * 1.700, y).split(",");
  return (
    <svg viewBox="0 0 300 200" className="cena" aria-hidden="true">
      <rect width="300" height="200" fill="var(--grama)" />
      <g stroke="var(--tinta-arte)" strokeWidth="1.300" strokeLinejoin="round">{CHAO[etapa]}</g>
      {/* A matriz deita o texto no plano do chão. */}
      <text transform={`matrix(0.866 0.5 -0.866 0.5 ${px} ${py})`} fontSize={corpo} className="pintura">{quantidade}</text>
      <path d={TUFOS} stroke="var(--tufo)" strokeWidth="1.300" fill="none" />
      <g className="objeto" stroke="var(--tinta-arte)" strokeWidth="1.300" strokeLinejoin="round">{CENAS[etapa]}</g>
    </svg>
  );
}
