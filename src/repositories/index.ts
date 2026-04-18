// src/repositories/index.ts
// ─────────────────────────────────────────────────────────────────────────────
// Interfaces de repositório — contratos de acesso a dados.
//
// Aqui definimos INTERFACES (contratos), não implementações.
// As implementações concretas (com Prisma) ficam em arquivos separados.
//
// Por que interfaces? Permite trocar o banco (PostgreSQL → MongoDB) sem
// alterar nenhuma regra de negócio. Também facilita mocks nos testes.
//
// Equivalente a IRepository<T> no .NET com Repository Pattern.
// ─────────────────────────────────────────────────────────────────────────────

import type { Account, AccountId, Transaction, TransactionId, LedgerEntry } from "../domain/index.js";

// ─── ACCOUNT REPOSITORY ──────────────────────────────────────────────────────
// `interface` em TypeScript define um contrato — igual ao C#.
export interface IAccountRepository {
  findById(id: AccountId): Promise<Account | null>;
  create(account: Omit<Account, "id" | "createdAt" | "updatedAt">): Promise<Account>;
  updateBalance(id: AccountId, newBalanceInCents: number): Promise<Account>;
}

// ─── TRANSACTION REPOSITORY ──────────────────────────────────────────────────
export interface ITransactionRepository {
  findById(id: TransactionId): Promise<Transaction | null>;
  findByIdempotencyKey(key: string): Promise<Transaction | null>;
  create(transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">): Promise<Transaction>;
  updateStatus(id: TransactionId, status: Transaction["status"]): Promise<Transaction>;
}

// ─── LEDGER REPOSITORY ───────────────────────────────────────────────────────
export interface ILedgerRepository {
  create(entry: Omit<LedgerEntry, "id" | "createdAt">): Promise<LedgerEntry>;
  findByAccountId(accountId: AccountId): Promise<LedgerEntry[]>;
}
