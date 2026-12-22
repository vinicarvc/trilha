// Reprova o PR que não mostra o que foi verificado.
import { pathToFileURL } from "node:url";

export function faltas(descricao, arquivos = []) {
  const texto = (descricao ?? "").replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const secao = (titulo) => texto.split(/^## /m).find((s) => s.startsWith(`${titulo}\n`))?.slice(titulo.length).trim() ?? "";
  const erros = [];
  if (!/#\d+/.test(secao("Issue"))) erros.push('a seção "Issue" precisa citar a issue (#número)');
  const criterios = secao("Critérios de aceite");
  if (!/- \[x\]/i.test(criterios)) erros.push("marque os critérios de aceite atendidos");
  if (/- \[ \]/.test(criterios)) erros.push("há critério de aceite não atendido");
  if (!secao("Evidência")) erros.push('a seção "Evidência" está vazia');
  const mexeNaTela = arquivos.some((a) => /^src\/.+\.(tsx|css)$/.test(a));
  if (mexeNaTela && !arquivos.some((a) => /^evidencias\/.+\.png$/.test(a))) {
    erros.push("mudança de tela precisa de print em evidencias/");
  }
  return erros;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const arquivos = (process.env.PR_ARQUIVOS ?? "").split("\n").filter(Boolean);
  const erros = faltas(process.env.PR_DESCRICAO, arquivos);
  erros.forEach((e) => console.error(`- ${e}`));
  process.exit(erros.length ? 1 : 0);
}
