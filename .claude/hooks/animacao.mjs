// Mudança com animação só passa depois que a skill "animate" foi carregada nesta sessão.
// PostToolUse (Skill, Read) registra a leitura; PreToolUse (Edit, Write) confere.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ANIMACAO = /@keyframes|@starting-style|\btransition\b|\btransition-|\banimat(e|ion)\b|\banimate-|motion\/react/;

export const temAnimacao = (arquivo, conteudo) => /\.(tsx|css)$/.test(arquivo) && ANIMACAO.test(conteudo);
export const carregouSkill = ({ skill = "", file_path = "" }) =>
  skill === "animate" || file_path.replaceAll("\\", "/").endsWith(".claude/skills/animate/SKILL.md");

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { hook_event_name, session_id = "", tool_input = {} } = JSON.parse(readFileSync(0, "utf8"));
  const marca = join(tmpdir(), `trilha-animate-${session_id.replace(/[^\w-]/g, "")}`);
  if (hook_event_name === "PostToolUse") {
    if (carregouSkill(tool_input)) writeFileSync(marca, "");
  } else if (temAnimacao(tool_input.file_path ?? "", tool_input.new_string ?? tool_input.content ?? "") && !existsSync(marca)) {
    console.error("Esta mudança tem animação: carregue antes a skill animate (.claude/skills/animate/SKILL.md).");
    process.exit(2);
  }
}
