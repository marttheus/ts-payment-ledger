// eslint.config.js
// Formato moderno do ESLint (Flat Config) — introduzido na v9.
// Equivalente ao .eslintrc.json antigo, mas mais flexível.

import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";

export default tseslint.config(
  // ─── REGRAS BASE ────────────────────────────────────────────────────────────
  // Regras recomendadas do ESLint para JavaScript puro.
  js.configs.recommended,

  // Regras recomendadas do plugin TypeScript.
  // Inclui verificações como: não usar `any`, não usar `as` desnecessário, etc.
  ...tseslint.configs.recommended,

  // ─── PRETTIER ───────────────────────────────────────────────────────────────
  // Desativa regras do ESLint que conflitam com o Prettier.
  // Deve ser o último na lista para sobrescrever corretamente.
  prettierConfig,

  // ─── CONFIGURAÇÃO CUSTOMIZADA ───────────────────────────────────────────────
  {
    // Diz ao ESLint para usar o tsconfig ao analisar os arquivos.
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },

    rules: {
      // Permite o uso de `_` prefixo para indicar variável intencionalmente não usada.
      // Ex: catch (_error) { ... } — comum em tratamento de erros.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],

      // Proíbe o uso de `any` explícito.
      // `any` é o "fugir da tipagem" — evitar é boa prática.
      "@typescript-eslint/no-explicit-any": "error",

      // Exige que funções async sempre tenham await.
      // Previne o erro comum de marcar função como async desnecessariamente.
      "@typescript-eslint/require-await": "error",

      // Proíbe floating promises (chamar função async sem await nem .catch).
      // Um dos bugs mais comuns em Node.js — promessa ignorada = erro silencioso.
      "@typescript-eslint/no-floating-promises": "error",

      // Exige o uso consistente de type imports.
      // `import type { Foo }` vs `import { Foo }` — melhora tree-shaking.
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },

  // ─── ARQUIVOS IGNORADOS ─────────────────────────────────────────────────────
  {
    ignores: ["dist/**", "node_modules/**", "coverage/**"],
  },
);
