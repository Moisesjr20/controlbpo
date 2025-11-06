# KYRIUSBPO - Sistema de Gestão Financeira

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-ISC-green.svg)

Sistema completo de gestão financeira com controle de contas a pagar/receber, cadastros diversos, gestão de contratos, controle de estoque opcional e sistema de permissões de usuário.

## 🎯 Visão Geral

KYRIUSBPO é um sistema de gestão financeira empresarial que oferece:

- ✅ Controle de Contas a Pagar e Receber
- ✅ Gestão de Fornecedores e Clientes
- ✅ Categorias e Centros de Custo
- ✅ Gestão de Contratos com alertas
- ✅ Integração automática com API de Câmbio
- ✅ Controle de Estoque (opcional)
- ✅ Sistema de Permissões (Master/Padrão)
- ✅ Dashboard e Relatórios
- ✅ Upload de documentos

## 🛠️ Stack Tecnológico

### Backend
- **Node.js 18+** com Express.js
- **PostgreSQL 14+** (banco de dados)
- **Prisma ORM** (gerenciamento de banco e migrations)
- **JWT** (autenticação)
- **bcrypt** (criptografia de senhas)
- **multer** (upload de arquivos)
- **node-cron** (tarefas agendadas)

### Frontend
- **React 18+** com TypeScript
- **Vite** (build tool)
- **React Router** (navegação)
- **React Query** (gerenciamento de estado)
- **React Hook Form + Zod** (formulários e validação)
- **TailwindCSS** (estilização)
- **Recharts** (gráficos)

## 📁 Estrutura do Projeto

```
kyriusbpo/
├── backend/
│   ├── src/
│   │   ├── config/          # Configurações
│   │   ├── controllers/     # Controladores
│   │   ├── services/        # Lógica de negócio
│   │   ├── repositories/    # Acesso a dados
│   │   ├── middlewares/     # Middlewares
│   │   ├── routes/          # Rotas da API
│   │   ├── utils/           # Utilitários
│   │   └── server.js        # Entrada da aplicação
│   ├── prisma/
│   │   ├── schema.prisma    # Schema do banco
│   │   └── migrations/      # Migrations
│   ├── uploads/             # Arquivos enviados
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── pages/           # Páginas
│   │   ├── services/        # Serviços API
│   │   ├── hooks/           # Custom hooks
│   │   ├── contexts/        # Contexts
│   │   ├── utils/           # Utilitários
│   │   ├── types/           # TypeScript types
│   │   └── main.tsx         # Entrada da aplicação
│   ├── public/              # Arquivos estáticos
│   └── package.json
│
├── checklist.txt            # Checklist de desenvolvimento
└── prompt.txt               # Requisitos do sistema
```

## 🚀 Instalação e Configuração

### Pré-requisitos

- Node.js 18 ou superior
- PostgreSQL 14 ou superior
- npm ou yarn

### Backend

```bash
cd backend
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Gerar Prisma Client
npm run prisma:generate

# Executar migrations
npm run prisma:migrate

# Iniciar servidor de desenvolvimento
npm run dev
```

### Frontend

```bash
cd frontend
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com a URL da API

# Iniciar servidor de desenvolvimento
npm run dev
```

## 🗄️ Banco de Dados

### Configuração do PostgreSQL

1. Instale o PostgreSQL 14+
2. Crie o banco de dados:
```sql
CREATE DATABASE kyriusbpo;
```

3. Configure a URL de conexão no arquivo `.env`:
```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/kyriusbpo?schema=public"
```

4. Execute as migrations:
```bash
npm run prisma:migrate
```

## 👥 Sistema de Permissões

### Usuário Master
- Acesso total ao sistema
- Gerenciamento de usuários
- Visualização de dados de cobrança
- Todas as funcionalidades operacionais

### Usuário Padrão
- Acesso às funcionalidades operacionais
- Sem acesso a gestão de usuários
- Sem acesso a dados sensíveis de cobrança

## 📊 Módulos do Sistema

### Cadastros
- Fornecedores
- Clientes
- Categorias
- Centros de Custo
- Empresas
- Usuários (apenas Master)

### Financeiro
- Contas a Pagar
- Contas a Receber
- Câmbio (atualização automática)
- Contratos

### Opcional
- Controle de Estoque
- Movimentações de Entrada/Saída

### Relatórios
- Dashboard financeiro
- Relatórios personalizados
- Exportação PDF/Excel

## 🔐 Segurança

- Autenticação JWT com refresh token
- Criptografia de senhas com bcrypt
- Proteção contra SQL Injection (Prisma ORM)
- Proteção contra XSS
- Rate limiting
- CORS configurado
- Helmet para headers de segurança

## 📏 Padrões de Código

- ESLint configurado em `backend/.eslintrc.json` e `frontend/.eslintrc.json`
- Prettier configurado via `.prettierrc.json` na raiz do repo
- EditorConfig disponível em `.editorconfig` para padronização cross-editor
- Convenções detalhadas em `docs/conventions.md`

## 🔧 Arquitetura

- Estrutura em camadas (Routes → Controllers → Services → Repositories → Middlewares)
- Detalhes e justificativas em `docs/architecture.md`

## 📝 Scripts Disponíveis

### Backend
```bash
npm run dev              # Desenvolvimento
npm start                # Produção
npm run prisma:generate  # Gerar Prisma Client
npm run prisma:migrate   # Executar migrations
npm run prisma:studio    # Interface visual do banco
```

### Frontend
```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build
npm run lint     # Linter
```

## 🌿 Fluxo de Versionamento

- Recomenda-se Trunk-Based Development com branches curtos e merges frequentes
- Padrão de commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, etc.)
- Nomear branches de forma descritiva (ex.: `feat/auth-login`, `fix/users-permission`)

## 🎨 Branding e Estilo

- Paleta de cores definida em `frontend/tailwind.config.ts` (namespace `brand` e `accent`)
- Logo placeholder em `frontend/public/logo.svg`
- Estilos base do Tailwind em `frontend/src/styles/tailwind.css`

Para habilitar Tailwind em páginas/componentes:
1. Importe `frontend/src/styles/tailwind.css` no entrypoint (ex.: `src/main.tsx`)
2. Use classes como `bg-brand-500`, `text-brand-700`, `bg-accent-500`

## 🌐 API Endpoints

A API estará disponível em `http://localhost:3001/api`

Documentação completa dos endpoints será disponibilizada após implementação.

## 🤝 Contribuindo

1. Faça commits frequentes
2. Siga os padrões de código estabelecidos
3. Teste cada funcionalidade antes de commitar
4. Mantenha a documentação atualizada

## 📄 Licença

ISC

## 📞 Suporte

Para suporte e dúvidas, consulte a documentação ou entre em contato com a equipe de desenvolvimento.

---

**KYRIUSBPO** - Sistema de Gestão Financeira
Versão 1.0.0
