// src/lib/index.ts
// ─────────────────────────────────────────────────────────────────────────────
// Utilitários e helpers compartilhados.
//
// Aqui ficam funções e configurações que não pertencem a nenhuma camada
// específica: gerador de IDs, formatação de datas, helpers de validação, etc.
// ─────────────────────────────────────────────────────────────────────────────

import { randomUUID } from "node:crypto";

// ─── ID GENERATION ───────────────────────────────────────────────────────────
// UUID v4 — padrão de mercado para IDs distribuídos.
// `node:crypto` é um módulo nativo do Node.js (sem instalação).
// O prefixo `node:` é a forma moderna de importar módulos nativos.
export const generateId = (): string => randomUUID();

// ─── MONEY ───────────────────────────────────────────────────────────────────
// Helpers para trabalhar com valores monetários em centavos.

// Converte reais para centavos: 10.50 → 1050
export const toCents = (amount: number): number => Math.round(amount * 100);

// Converte centavos para reais: 1050 → 10.50
export const fromCents = (cents: number): number => cents / 100;

// Formata valor em centavos para exibição: 1050 → "R$ 10,50"
export const formatCurrency = (cents: number, currency = "BRL"): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(fromCents(cents));
};
