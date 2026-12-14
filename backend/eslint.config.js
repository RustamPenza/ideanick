import rootConfig from "../eslint.config.js";

export default [
  ...rootConfig,
  {
    files: ['**/*.ts', '**/*.tsx'], // ← ESLint будет искать .ts и .tsx здесь
    rules: {
      // ваши правила
    },
  },
];