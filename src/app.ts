// src/app.ts
// ─────────────────────────────────────────────────────────────────────────────
// Ponto de entrada da aplicação.
// Equivalente ao Program.cs no .NET — aqui você registra plugins,
// configura o servidor e faz o bootstrap da aplicação.
// ─────────────────────────────────────────────────────────────────────────────

import Fastify from "fastify";

// Cria a instância do servidor Fastify.
// `logger: true` já configura o Pino (logger estruturado) automaticamente.
const app = Fastify({
  logger: true,
});

// ─── ROTAS ───────────────────────────────────────────────────────────────────
// Health check — rota padrão de mercado para verificar se o servidor está vivo.
// Usada por load balancers, Kubernetes, e ferramentas de monitoramento.
app.get("/health", async () => {
  return { status: "ok", timestamp: new Date().toISOString() };
});

// ─── START ───────────────────────────────────────────────────────────────────
const start = async (): Promise<void> => {
  try {
    // process.env são as variáveis de ambiente.
    // Equivalente ao IConfiguration no .NET.
    const port = Number(process.env["PORT"] ?? 3000);
    const host = process.env["HOST"] ?? "0.0.0.0";

    await app.listen({ port, host });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

// Inicia o servidor
await start();
