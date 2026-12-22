import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { criarVaga, moverVaga, taxaDeEntrevista } from "../src/lib/vagas.ts";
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

test("gravações simultâneas não se perdem", async () => {
  process.env.TRILHA_DADOS = join(await mkdtemp(join(tmpdir(), "trilha-")), "dados.json");
  assert.deepEqual(await lerVagas(), []);
  await Promise.all(Array.from({ length: 20 }, () => alterarVagas((v) => [...v, nova()])));
  assert.equal((await lerVagas()).length, 20);
});
