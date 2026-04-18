// tests/unit/lib.test.ts
// ─────────────────────────────────────────────────────────────────────────────
// Testes unitários dos utilitários de lib/.
//
// Testes unitários = testam uma unidade isolada de código, sem dependências
// externas (banco, rede, fila). Rápidos e determinísticos.
//
// Estrutura padrão:
// - describe() → agrupa testes relacionados (equivalente a uma classe de teste)
// - it() → descreve um comportamento esperado (equivalente a [Fact] no xUnit)
// - expect() → assertion (equivalente ao Assert.Equal no xUnit)
// ─────────────────────────────────────────────────────────────────────────────

import { describe, it, expect } from "vitest";
import { toCents, fromCents, formatCurrency, generateId } from "../../src/lib/index.js";

// ─── toCents ─────────────────────────────────────────────────────────────────
describe("toCents", () => {
  it("should convert whole reais to cents", () => {
    expect(toCents(10)).toBe(1000);
  });

  it("should convert decimal reais to cents", () => {
    expect(toCents(10.5)).toBe(1050);
  });

  it("should handle floating point precision correctly", () => {
    // Sem Math.round, 10.15 * 100 = 1014.9999... em JavaScript
    // Este teste garante que nossa função trata isso corretamente.
    expect(toCents(10.15)).toBe(1015);
  });

  it("should convert zero", () => {
    expect(toCents(0)).toBe(0);
  });
});

// ─── fromCents ───────────────────────────────────────────────────────────────
describe("fromCents", () => {
  it("should convert cents to reais", () => {
    expect(fromCents(1000)).toBe(10);
  });

  it("should convert cents to decimal reais", () => {
    expect(fromCents(1050)).toBe(10.5);
  });
});

// ─── formatCurrency ──────────────────────────────────────────────────────────
describe("formatCurrency", () => {
  it("should format BRL currency", () => {
    const result = formatCurrency(1050);
    // Verifica que o valor formatado contém "10,50" (formato BR)
    expect(result).toContain("10,50");
  });
});

// ─── generateId ──────────────────────────────────────────────────────────────
describe("generateId", () => {
  it("should generate a valid UUID v4", () => {
    const id = generateId();
    // Regex do formato UUID v4: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
    const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    expect(id).toMatch(uuidV4Regex);
  });

  it("should generate unique IDs", () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });
});
