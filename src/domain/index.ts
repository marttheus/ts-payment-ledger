// src/domain/index.ts
// ─────────────────────────────────────────────────────────────────────────────
// Camada de Domínio — o coração da aplicação.
//
// Aqui ficam as ENTIDADES e TIPOS do negócio, sem dependência de nenhum
// framework, banco de dados ou biblioteca externa.
//
// No .NET isso equivale ao projeto Domain em uma Clean Architecture:
// - Entities
// - Value Objects
// - Domain Events
// - Interfaces de repositório
//
// Regra de ouro: nenhum import de fora do domínio aqui.
// ─────────────────────────────────────────────────────────────────────────────

// ─── ACCOUNT ─────────────────────────────────────────────────────────────────

// `type` em TypeScript define um alias de tipo.
// Para entidades de domínio simples, é preferível a `class` — sem overhead.
export type AccountId = string;
export type Currency = "BRL" | "USD" | "EUR";

export type Account = {
  id: AccountId;
  ownerId: string;
  currency: Currency;
  // Saldo sempre em centavos (inteiro) para evitar problemas de ponto flutuante.
  // Padrão de mercado em Fintechs — nunca use float para dinheiro.
  balanceInCents: number;
  createdAt: Date;
  updatedAt: Date;
};

// ─── TRANSACTION ─────────────────────────────────────────────────────────────

export type TransactionId = string;
export type TransactionStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
export type TransactionType = "DEPOSIT" | "WITHDRAWAL" | "TRANSFER";

export type Transaction = {
  id: TransactionId;
  // Chave de idempotência — garante que a mesma operação não seja processada
  // duas vezes. Conceito crítico em Fintechs.
  idempotencyKey: string;
  type: TransactionType;
  status: TransactionStatus;
  amountInCents: number;
  currency: Currency;
  sourceAccountId: AccountId | null; // null em depósitos
  destinationAccountId: AccountId | null; // null em saques
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
};

// ─── LEDGER ENTRY ────────────────────────────────────────────────────────────
// Double-entry bookkeeping: cada transação gera DUAS entradas no ledger.
// Uma de débito (saída) e uma de crédito (entrada).
// Princípio contábil de 500 anos — base de qualquer sistema financeiro.

export type EntryType = "DEBIT" | "CREDIT";

export type LedgerEntry = {
  id: string;
  transactionId: TransactionId;
  accountId: AccountId;
  type: EntryType;
  amountInCents: number;
  balanceAfterInCents: number; // Saldo da conta após esta entrada
  createdAt: Date;
};
