import tseslint from 'typescript-eslint'

// Правила для TypeScript. Требуют информации о типах, поэтому блок сам подключает
// парсер и включает projectService: каждый .ts/.tsx должен входить в какой-нибудь tsconfig.
// tsconfigRootDir проект задаёт сам, если корень не совпадает с папкой запуска ESLint:
//   { ...goodwin.typescript, languageOptions: { ...goodwin.typescript.languageOptions,
//       parserOptions: { ...goodwin.typescript.languageOptions.parserOptions, tsconfigRootDir: import.meta.dirname } } }
export default {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
        parser: tseslint.parser,
        parserOptions: {
            projectService: true,
            ecmaFeatures: { jsx: true },
        },
    },
    plugins: {
        '@typescript-eslint': tseslint.plugin,
    },
    rules: {
        // Только явные сравнения в условиях: if (x !== null), а не if (x).
        // Неявные проверки путают null, undefined, 0, NaN и '' — на этом уже ловили баги.
        '@typescript-eslint/strict-boolean-expressions': ['error', {
            allowAny: false,
            allowNullableBoolean: false,
            allowNullableEnum: false,
            allowNullableNumber: false,
            allowNullableObject: false,
            allowNullableString: false,
            allowNumber: false,
            allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing: false,
            allowString: false,
        }],
        // Убирает лишние проверки: x !== null там, где по типу null не бывает.
        '@typescript-eslint/no-unnecessary-condition': 'error',
        // ?? вместо ||: 0 и '' не должны превращаться в значение по умолчанию.
        '@typescript-eslint/prefer-nullish-coalescing': 'error',
        // Промисы: забытый await, async-функция там, где ждут обычную.
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/no-misused-promises': 'error',
        // switch по union-типу должен разбирать все варианты.
        '@typescript-eslint/switch-exhaustiveness-check': 'error',
    }
}
