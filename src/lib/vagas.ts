export const ETAPAS = ["enviado", "entrevista", "proposta", "recusado"] as const;
export type Etapa = (typeof ETAPAS)[number];

export type Vaga = {
  id: string;
  empresa: string;
  cargo: string;
  etapa: Etapa;
  historico: { etapa: Etapa; em: string }[];
  /** Último retorno dado pela pessoa. Ausente até o primeiro. */
  retornoEm?: string;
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

export type Resumo = ReturnType<typeof resumir>;
export type Parada = Exclude<Etapa, "recusado">;

export function resumir(vagas: Vaga[]) {
  const porEtapa: Record<Etapa, number> = { enviado: 0, entrevista: 0, proposta: 0, recusado: 0 };
  for (const vaga of vagas) porEtapa[vaga.etapa]++;
  const percurso: Parada[] = ["proposta", "entrevista", "enviado"];
  return {
    total: vagas.length,
    emAndamento: vagas.length - porEtapa.recusado,
    taxa: taxaDeEntrevista(vagas),
    porEtapa,
    /** Etapa da candidatura ativa mais adiantada, ou null se não há nenhuma ativa. */
    parada: percurso.find((etapa) => porEtapa[etapa] > 0) ?? null,
  };
}

export function naEtapaDesde(vaga: Vaga): string {
  return vaga.historico[vaga.historico.length - 1].em;
}

const PRAZO_DE_RETORNO = 7 * 24 * 60 * 60 * 1000;

/** Parada há 7 dias, contados da última mudança de etapa ou do último retorno. */
export function pedeRetorno(vaga: Vaga, agora: Date): boolean {
  if (vaga.etapa !== "enviado" && vaga.etapa !== "entrevista") return false;
  const ultimoSinal = Math.max(Date.parse(naEtapaDesde(vaga)), vaga.retornoEm ? Date.parse(vaga.retornoEm) : 0);
  return agora.getTime() - ultimoSinal >= PRAZO_DE_RETORNO;
}

export function registrarRetorno(vaga: Vaga, agora = new Date()): Vaga {
  return { ...vaga, retornoEm: agora.toISOString() };
}

/** "21 de dez.", com o ano quando não é o atual. */
export function diaCurto(iso: string, agora: Date): string {
  const data = new Date(iso);
  const ano = data.getFullYear() === agora.getFullYear() ? undefined : "numeric";
  return data.toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: ano });
}

/** A vaga que mudou por último, se foi há menos de `janela` milissegundos. */
export function mudouAgora(vagas: Vaga[], agora: Date, janela = 2000): string | null {
  const ultima = vagas.reduce<Vaga | null>((a, b) => (a && naEtapaDesde(a) > naEtapaDesde(b) ? a : b), null);
  return ultima && agora.getTime() - Date.parse(naEtapaDesde(ultima)) < janela ? ultima.id : null;
}

/**
 * Um azulejo por candidatura enquanto cabem; acima disso, a proporção de cada etapa.
 * Etapa com alguma candidatura sempre aparece.
 */
export function mosaico(porEtapa: Record<Etapa, number>, casas = 24): (Etapa | null)[] {
  const total = ETAPAS.reduce((soma, e) => soma + porEtapa[e], 0);
  if (total <= casas) {
    const cheias: (Etapa | null)[] = ETAPAS.flatMap((e) => Array<Etapa>(porEtapa[e]).fill(e));
    return cheias.concat(Array(casas - total).fill(null));
  }
  const ideal = (e: Etapa) => (porEtapa[e] / total) * casas;
  const cota = { ...porEtapa };
  for (const e of ETAPAS) cota[e] = porEtapa[e] && Math.max(1, Math.round(ideal(e)));
  for (let sobra; (sobra = casas - ETAPAS.reduce((soma, e) => soma + cota[e], 0)) !== 0; ) {
    // Ajusta uma casa por vez na etapa mais distante da proporção exata.
    const passo = Math.sign(sobra);
    const candidatas = ETAPAS.filter((e) => cota[e] > (passo < 0 ? 1 : 0));
    const alvo = candidatas.reduce((a, b) => (passo * (ideal(b) - cota[b]) > passo * (ideal(a) - cota[a]) ? b : a));
    cota[alvo] += passo;
  }
  return ETAPAS.flatMap((e) => Array<Etapa>(cota[e]).fill(e));
}
