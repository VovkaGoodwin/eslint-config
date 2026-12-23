import stylistic from '@stylistic/eslint-plugin'

// Стиль для любых файлов (js, ts, jsx, tsx).
// Форматирующие правила — из @stylistic: встроенные в ESLint (indent, quotes, semi…) устарели
// и будут удалены, а встроенный indent к тому же не понимает синтаксис TypeScript.
export default {
    plugins: {
        '@stylistic': stylistic,
    },
    rules: {
        'arrow-body-style': ["error", "as-needed"],
        eqeqeq: ["error"],
        'prefer-const': 'error',
        curly: ["error", "all"],
        '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
        '@stylistic/block-spacing': ['error', 'always'],
        '@stylistic/space-before-blocks': ['error', 'always'],
        '@stylistic/arrow-parens': ["error", "always"],
        // Остальные опции indent — значения по умолчанию. JSX тоже выравнивает этот же indent.
        '@stylistic/indent': ['error', 2],
        '@stylistic/object-curly-spacing': ['error', 'always'],
        '@stylistic/quote-props': ['error', 'as-needed', {keywords: false, unnecessary: true, numbers: false}],
        '@stylistic/quotes': ['error', 'single', {avoidEscape: true}],
        '@stylistic/semi': ["error", "always"],
    }
}
