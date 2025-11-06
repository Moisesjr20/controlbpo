# Convenções de Código

## Gerais
- Nomes claros e intencionais
- Funções pequenas e focadas (SRP)
- Evitar comentários óbvios; documentar o "porquê" em lógicas complexas
- DRY: abstrair trechos repetidos em utilitários

## JavaScript/TypeScript
- `eqeqeq`: sempre usar estrita igualdade
- `prefer-const`: usar `const` quando possível
- Evitar `any`; tipar objetos e retornos
- Pastas escrevem no singular usando domínio do contexto

## Estrutura de Pastas
- Backend: `config/`, `controllers/`, `services/`, `repositories/`, `middlewares/`, `routes/`, `utils/`
- Frontend: `components/`, `pages/`, `services/`, `hooks/`, `contexts/`, `types/`, `utils/`

## Commits
- Padrão: Conventional Commits
  - `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `build:`

## Linters e Formatação
- ESLint em backend e frontend
- Prettier com regras comuns (aspas simples, largura 100)
- EditorConfig para padronização cross-editor

## Segurança
- Nunca colocar segredos no código; usar `.env`
- Validar e sanitizar input (`express-validator`, `zod`)
- Seguir OWASP Top 10 no contexto