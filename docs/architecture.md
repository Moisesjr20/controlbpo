# Arquitetura do Sistema (KYRIUSBPO)

## Visão Geral
Arquitetura em camadas, orientada a serviços, seguindo princípios de separação de responsabilidades:

- Camada de Rotas (`backend/src/routes`): expõe endpoints e delega para controllers.
- Camada de Controllers (`backend/src/controllers`): orquestra requisições e respostas.
- Camada de Services (`backend/src/services`): contém regras de negócio.
- Camada de Repositories (`backend/src/repositories`): acesso a dados via Prisma ORM.
- Camada de Middlewares (`backend/src/middlewares`): autenticação, autorização, validação, segurança.
- Camada de Config (`backend/src/config`): variáveis de ambiente, conexões e configurações.
- Utilitários (`backend/src/utils`): funções auxiliares reutilizáveis.

### Justificativa
- KISS e YAGNI: estrutura simples, direta e extensível.
- SOLID: cada camada tem uma responsabilidade única; serviços abertos à extensão.
- Testabilidade: serviços e repositórios com dependências injetáveis facilitam mocks em testes.

## Backend
- Framework: Express.js
- Banco: PostgreSQL
- ORM: Prisma
- Autenticação: JWT + bcrypt
- Segurança: Helmet, CORS, Rate Limiting, validações.

## Frontend
- Framework: React + TypeScript
- Estado assíncrono: React Query
- Formulários: React Hook Form + Zod
- Estilo: TailwindCSS
- Roteamento: React Router

## Fluxo de Solicitação (Exemplo)
1. Rota recebe a requisição
2. Middleware valida autenticação/autorizações
3. Controller valida entrada e chama Service
4. Service aplica regras de negócio e usa Repository
5. Repository consulta o banco via Prisma
6. Controller devolve resposta padronizada

## Padrões Adotados
- DTOs e Schemas de validação para entradas e saídas
- Erros tratados com middlewares de erro
- Logs mínimos com `morgan` e pontos estratégicos de auditoria

## Próximos Passos
- Definir contratos de interfaces em services/repositories
- Configurar testes unitários para serviços críticos