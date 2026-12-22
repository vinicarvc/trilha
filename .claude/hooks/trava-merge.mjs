// Hook PreToolUse: decide se um comando de merge pode rodar. Falha fechado.
// É uma rede de segurança, não uma barreira: a proteção real é a proteção de branch no GitHub.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { classificar } from '../../scripts/risco.mjs';

export function decidir(comando, config, consultarPR) {
  if (/\bgit\b[^;&|\n]*\bpush\b[^;&|\n]*\b(main|master)\b/.test(comando)) return 'push direto na main não é permitido; abra um PR';
  if (/\bgh\s+api\b[\s\S]*(\/merge\b|mergePullRequest|enablePullRequestAutoMerge)/.test(comando)) return 'merge pela API não é permitido; use gh pr merge <número>';
  if (!/\bgh\b[^;&|\n]*\bpr\s+merge\b/.test(comando)) return null;
  if (/--admin\b/.test(comando)) return 'merge com --admin ignora as proteções';
  if (!config.autoMerge) return 'merge automático desligado em fluxo.json; o merge é da pessoa';
  const numero = comando.match(/^\s*gh\s+pr\s+merge\s+(\d+)(\s+--(squash|rebase|merge|delete-branch))*\s*$/)?.[1];
  if (!numero) return 'use apenas: gh pr merge <número> --squash';
  const pr = consultarPR(numero);
  if (classificar(pr.arquivos) === 'alto') return 'risco alto; o merge é da pessoa';
  if (!pr.checksOk) return 'os checks do PR não passaram';
  return null;
}

function consultarPR(numero) {
  const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' });
  const arquivos = gh('pr', 'diff', numero, '--name-only').split('\n').filter(Boolean);
  let checksOk = true;
  try {
    gh('pr', 'checks', numero); // sai com erro se algum check falhou, está pendente ou não existe
  } catch {
    checksOk = false;
  }
  return { arquivos, checksOk };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  let motivo;
  try {
    const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
    const config = JSON.parse(readFileSync(new URL('../../fluxo.json', import.meta.url), 'utf8'));
    motivo = decidir(tool_input?.command ?? '', config, consultarPR);
  } catch (erro) {
    motivo = `a trava não conseguiu avaliar o comando: ${erro.message}`;
  }
  if (motivo) {
    console.error(`Bloqueado: ${motivo}`);
    process.exit(2);
  }
}
