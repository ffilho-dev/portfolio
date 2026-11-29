import { defineConfig } from "lint-staged/config";

const CODE = "*.{js,jsx,mjs,cjs,ts,tsx}";

export default defineConfig({
  // Código: ESLint corrige o que der e falha em qualquer erro ou warning;
  // em seguida o Prettier formata. Executados em sequência (sem corrida).
  [CODE]: [
    "eslint --fix --max-warnings=0 --no-warn-ignored",
    "prettier --write",
  ],
  // Demais arquivos (CSS, JSON, MD…): só Prettier, ignorando tipos desconhecidos.
  "!(*.{js,jsx,mjs,cjs,ts,tsx})": "prettier --write --ignore-unknown",
});
