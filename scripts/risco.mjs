// Classifica o risco de um PR pelos arquivos alterados. O que não é conhecido é risco alto.
// Uso: git diff --name-only origin/main... | node scripts/risco.mjs
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const BAIXO = /^(docs|evidencias|testes|e2e)\/|^(README|GLOSSARY)\.md$/;
const MEDIO = /^(src|public)\//;
// Instruções que os agentes seguem são tão sensíveis quanto o CI.
const ALTO = /^docs\/agents\/|(^|\/)(CLAUDE|AGENTS)\.md$|(^|\/)\.claude\//;

export function classificar(arquivos) {
  if (arquivos.length === 0 || arquivos.some((a) => ALTO.test(a) || !(BAIXO.test(a) || MEDIO.test(a)))) return "alto";
  return arquivos.some((a) => MEDIO.test(a)) ? "medio" : "baixo";
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  console.log(classificar(readFileSync(0, "utf8").split("\n").filter(Boolean)));
}
