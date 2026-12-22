export const ETAPAS = ["enviado", "entrevista", "proposta", "recusado"] as const;
export type Etapa = (typeof ETAPAS)[number];

export type Vaga = {
  id: string;
  empresa: string;
  cargo: string;
  etapa: Etapa;
  historico: { etapa: Etapa; em: string }[];
};

export function criarVaga(empresa: string, cargo: string, agora = new Date()): Vaga {
  if (!empresa.trim() || !cargo.trim()) throw new Error("Informe a empresa e o cargo.");
  return {
    id: crypto.randomUUID(),
    empresa: empresa.trim(),
    cargo: cargo.trim(),
    etapa: "enviado",
    historico: [{ etapa: "enviado", em: agora.toISOString() }],
  };
}

export function moverVaga(vaga: Vaga, etapa: string, agora = new Date()): Vaga {
  const destino = ETAPAS.find((e) => e === etapa);
  if (!destino) throw new Error(`Etapa inválida: ${etapa}`);
  if (destino === vaga.etapa) return vaga;
  return { ...vaga, etapa: destino, historico: [...vaga.historico, { etapa: destino, em: agora.toISOString() }] };
}

/** Fração das candidaturas que chegaram a entrevista, mesmo que depois tenham sido recusadas. */
export function taxaDeEntrevista(vagas: Vaga[]): number {
  if (vagas.length === 0) return 0;
  return vagas.filter((v) => v.historico.some((h) => h.etapa === "entrevista")).length / vagas.length;
}
