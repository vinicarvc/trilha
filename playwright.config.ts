import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig } from "@playwright/test";

const porta = Number(process.env.PORTA_E2E ?? 3100);

export default defineConfig({
  testDir: "e2e",
  workers: 1,
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://127.0.0.1:${porta}`, channel: "chrome", locale: "pt-BR" },
  webServer: {
    command: `npx next start -H 127.0.0.1 -p ${porta}`,
    url: `http://127.0.0.1:${porta}`,
    reuseExistingServer: false,
    // Dados descartáveis: a verificação nunca toca em dados.local.json.
    env: { TRILHA_DADOS: join(mkdtempSync(join(tmpdir(), "trilha-e2e-")), "dados.json") },
  },
});
