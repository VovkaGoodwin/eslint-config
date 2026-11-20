import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import stylistic from '@stylistic/eslint-plugin'

export default {
    plugins: { react, 'react-hooks': reactHooks, '@stylistic': stylistic },
    rules: {
        'react/function-component-definition': [
            2, {"namedComponents": ["arrow-function"]}
        ],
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