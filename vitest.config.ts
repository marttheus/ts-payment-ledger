// vitest.config.ts
// ─────────────────────────────────────────────────────────────────────────────
// Configuração do Vitest — framework de testes.
// Equivalente ao xunit.runner.json ou TestProject no .NET.
// ─────────────────────────────────────────────────────────────────────────────

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Usa o tsconfig específico para testes
    typecheck: {
      tsconfig: "./tsconfig.test.json",
    },

    // Ambiente de execução dos testes.
    // "node" = ambiente Node.js puro (sem DOM de browser).
    environment: "node",

    // Padrão de arquivos que o Vitest vai considerar como testes.
    // Procura arquivos .test.ts ou .spec.ts em qualquer lugar.
    include: ["tests/**/*.{test,spec}.ts"],

    // Configuração de cobertura de código.
    // Roda com: npm run test:coverage
    coverage: {
      provider: "v8", // Motor de cobertura nativo do Node.js
      reporter: ["text", "html", "lcov"],
      include: ["src/**/*.ts"],
      exclude: ["src/app.ts"], // Arquivo de bootstrap — não precisa de cobertura
    },

    // Carrega variáveis de ambiente do arquivo .env para os testes
    env: {
      NODE_ENV: "test",
    },
  },
});
