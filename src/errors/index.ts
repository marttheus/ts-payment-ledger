// src/errors/index.ts
// ─────────────────────────────────────────────────────────────────────────────
// Hierarquia de erros da aplicação.
//
// Em vez de lançar `new Error("mensagem genérica")`, definimos erros
// específicos com tipos bem definidos. Isso permite:
// - Tratamento diferenciado por tipo de erro (404, 422, 500, etc.)
// - Mensagens de erro consistentes na API
// - Stack traces mais claros
//
// Equivalente a criar exceções customizadas herdando de Exception no C#.
// ─────────────────────────────────────────────────────────────────────────────

// ─── BASE ERROR ──────────────────────────────────────────────────────────────
// Todos os erros da aplicação herdam deste.
// `abstract` = não pode ser instanciado diretamente, apenas suas subclasses.
export abstract class AppError extends Error {
  abstract readonly statusCode: number;
  abstract readonly code: string;

  constructor(message: string) {
    // Chama o construtor da classe pai (Error nativa do JavaScript)
    super(message);
    // Necessário em TypeScript ao herdar de Error — corrige o prototype chain
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = new.target.name;
  }

  // Serializa o erro para o formato de resposta da API
  toJSON(): Record<string, unknown> {
    return {
      error: {
        code: this.code,
        message: this.message,
      },
    };
  }
}

// ─── ERROS DE DOMÍNIO ────────────────────────────────────────────────────────

// 404 — Recurso não encontrado
export class NotFoundError extends AppError {
  readonly statusCode = 404;
  readonly code = "NOT_FOUND";

  constructor(resource: string, id: string) {
    super(`${resource} with id '${id}' not found`);
  }
}

// 422 — Regra de negócio violada (ex: saldo insuficiente)
export class BusinessRuleError extends AppError {
  readonly statusCode = 422;
  readonly code = "BUSINESS_RULE_VIOLATION";
}

// 409 — Conflito (ex: operação com a mesma idempotency-key já foi processada)
export class IdempotencyConflictError extends AppError {
  readonly statusCode = 409;
  readonly code = "IDEMPOTENCY_CONFLICT";

  constructor(idempotencyKey: string) {
    super(`Operation with idempotency key '${idempotencyKey}' already exists`);
  }
}

// 400 — Dados de entrada inválidos
export class ValidationError extends AppError {
  readonly statusCode = 400;
  readonly code = "VALIDATION_ERROR";
}
