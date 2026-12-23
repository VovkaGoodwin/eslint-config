import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import stylistic from '@stylistic/eslint-plugin'

export default {
    plugins: { react, 'react-hooks': reactHooks, '@stylistic': stylistic },
    rules: {
        'react/function-component-definition': [
            'error',
            {
                namedComponents: 'arrow-function',
                unnamedComponents: 'arrow-function',
            },
        ],
        'no-restricted-syntax': [
            'error',
            {
                selector: [
                    'VariableDeclarator > :matches(JSXElement, JSXFragment)',
                    'VariableDeclarator > :matches(LogicalExpression, ConditionalExpression) > :matches(JSXElement, JSXFragment)',
                ].join(', '),
                message: 'Вынесите JSX в отдельный компонент или используйте его в return.',
            },
            {
                selector: 'JSXAttribute > JSXExpressionContainer > ConditionalExpression:has(> :matches(JSXElement, JSXFragment))',
                message: 'Вынесите условный JSX из пропса в отдельный компонент.',
            },
        ],
        '@stylistic/jsx-first-prop-new-line': ['error', 'multiline'],
        '@stylistic/jsx-max-props-per-line': ['error', { maximum: 1, when: 'multiline' }],
        '@stylistic/jsx-wrap-multilines': ['error', {
            declaration: 'parens-new-line',
            assignment: 'parens-new-line',
            return: 'parens-new-line',
            logical: 'parens-new-line',
            condition: 'parens-new-line',
        }],
        // Отступы JSX — в @stylistic/indent (general); react/jsx-indent* устарели.
        // Закрывающие > и /> — вровень с открывающим тегом, а не с атрибутами.
        '@stylistic/jsx-closing-bracket-location': 'error',
        '@stylistic/jsx-closing-tag-location': 'error',
        'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
        'react/react-in-jsx-scope': 'off',
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'warn',
    },
    settings: {
        react: {
            version: 'detect',
        }
    }
}