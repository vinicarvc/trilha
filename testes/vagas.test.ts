import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { criarVaga, diaCurto, mosaico, moverVaga, mudouAgora, naEtapaDesde, resumir, taxaDeEntrevista } from "../src/lib/vagas.ts";
import { alterarVagas, lerVagas } from "../src/lib/armazenamento.ts";

const nova = () => criarVaga("Acme", "Dev");

test("vaga nova começa como enviada", () => {
  assert.equal(nova().etapa, "enviado");
});

test("empresa e cargo são obrigatórios", () => {
  assert.throws(() => criarVaga(" ", "Dev"));
  assert.throws(() => criarVaga("Acme", ""));
});

test("recusa etapa desconhecida", () => {
  assert.throws(() => moverVaga(nova(), "sumiu"));
});

test("mover para a mesma etapa não altera o histórico", () => {
  assert.equal(moverVaga(nova(), "enviado").historico.length, 1);
});

test("taxa conta quem passou por entrevista e depois foi recusado", () => {
  const recusada = moverVaga(moverVaga(nova(), "entrevista"), "recusado");
  assert.equal(taxaDeEntrevista([recusada, nova()]), 0.5);
  assert.equal(taxaDeEntrevista([]), 0);
});

test("o resumo conta por etapa e deixa as recusadas fora do andamento", () => {
  const r = resumir([nova(), nova(), moverVaga(nova(), "entrevista"), moverVaga(nova(), "recusado")]);
  assert.equal(r.total, 4);
  assert.equal(r.emAndamento, 3);
  assert.deepEqual(r.porEtapa, { enviado: 2, entrevista: 1, proposta: 0, recusado: 1 });
});

test("o trem para na candidatura ativa mais adiantada", () => {
  const entrevista = moverVaga(nova(), "entrevista");
  const proposta = moverVaga(entrevista, "proposta");
  assert.equal(resumir([proposta, nova()]).parada, "proposta");
  assert.equal(resumir([moverVaga(proposta, "recusado"), entrevista, nova()]).parada, "entrevista");
  assert.equal(resumir([moverVaga(nova(), "recusado")]).parada, null);
  assert.equal(resumir([]).parada, null);
});

test("sabe desde quando a vaga está na etapa atual", () => {
  const vaga = criarVaga("Acme", "Dev", new Date("2026-12-01T12:00:00Z"));
  assert.equal(naEtapaDesde(moverVaga(vaga, "entrevista", new Date("2026-12-10T12:00:00Z"))), "2026-12-10T12:00:00.000Z");
});

test("a data mostra o ano só quando não é o atual", () => {
  const agora = new Date("2026-12-21T12:00:00Z");
  assert.equal(diaCurto("2026-12-10T12:00:00Z", agora), "10 de dez.");
  assert.match(diaCurto("2025-12-10T12:00:00Z", agora), /10 de dez\. de 2025/);
});

test("destaca a última vaga que mudou, e só por um instante", () => {
  const a = criarVaga("A", "Dev", new Date("2026-12-21T12:00:00Z"));
  const b = criarVaga("B", "Dev", new Date("2026-12-21T12:00:01Z"));
  assert.equal(mudouAgora([a, b], new Date("2026-12-21T12:00:01.500Z")), b.id);
  assert.equal(mudouAgora([b, a], new Date("2026-12-21T12:00:01.500Z")), b.id);
  assert.equal(mudouAgora([a, b], new Date("2026-12-21T12:00:10Z")), null);
  assert.equal(mudouAgora([], new Date()), null);
});

test("o mosaico tem um azulejo por candidatura e sobra vidro vazio", () => {
  const casas = mosaico({ enviado: 2, entrevista: 1, proposta: 0, recusado: 1 });
  assert.equal(casas.length, 24);
  assert.deepEqual(casas.slice(0, 5), ["enviado", "enviado", "entrevista", "recusado", null]);
});

test("com muitas candidaturas, o mosaico vira proporção e ninguém some", () => {
  const conta = (casas: (string | null)[], etapa: string) => casas.filter((c) => c === etapa).length;
  const metade = mosaico({ enviado: 100, entrevista: 50, proposta: 0, recusado: 50 });
  assert.deepEqual([conta(metade, "enviado"), conta(metade, "entrevista"), conta(metade, "recusado")], [12, 6, 6]);
  const extremo = mosaico({ enviado: 997, entrevista: 1, proposta: 1, recusado: 1 });
  assert.equal(extremo.length, 24);
  assert.deepEqual([conta(extremo, "enviado"), conta(extremo, "proposta")], [21, 1]);
});

test("gravações simultâneas não se perdem", async () => {
  process.env.TRILHA_DADOS = join(await mkdtemp(join(tmpdir(), "trilha-")), "dados.json");
  assert.deepEqual(await lerVagas(), []);
  await Promise.all(Array.from({ length: 20 }, () => alterarVagas((v) => [...v, nova()])));
  assert.equal((await lerVagas()).length, 20);
});
