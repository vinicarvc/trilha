// Um comando só: o mesmo que o agente roda na máquina e o CI roda no PR.
import { spawn } from "node:child_process";

function rodar(nome, comando, ...args) {
  return new Promise((pronto) => {
    let saida = "";
    const processo = spawn(comando, args, { env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
    processo.stdout.on("data", (d) => (saida += d));
    processo.stderr.on("data", (d) => (saida += d));
    processo.on("error", (erro) => (saida += erro.message));
    processo.on("close", (codigo) => {
      console.log(`${codigo === 0 ? "ok  " : "ERRO"} ${nome}`);
      if (codigo !== 0) console.log(saida);
      pronto(codigo === 0);
    });
  });
}

const base = await Promise.all([
  rodar("lint", "npm", "run", "lint"),
  rodar("testes", "npm", "test"),
  rodar("build e tipos", "npm", "run", "build"),
]);
// O e2e usa o build, então só roda se ele passou.
if (!base.every(Boolean) || !(await rodar("app no navegador", "npm", "run", "e2e"))) process.exit(1);
