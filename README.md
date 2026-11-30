# SmartNotes API

API de gerenciamento de notas pessoais, desenvolvida como trabalho prático da disciplina de Gerência de Configuração (UFAM/IComp).

## Tecnologias

- Node.js
- Express.js
- TypeScript
- Prisma (ORM)
- MySQL
- Docker e Docker Compose

## Como executar

Todos os comandos são executados dentro da pasta `backend/`.

1. Copie `.env.example` para `.env` e preencha as senhas:
   `cp .env.example .env`
2. Suba os serviços (MySQL, API e phpMyAdmin):
   `docker compose up -d --build`
3. Aplique as migrations do banco:
   `docker compose exec api npx prisma migrate deploy`
4. Verifique os serviços com `docker compose ps` (`db` e `api` devem ficar `healthy`) e acesse:
   - API: http://localhost:3001/health e http://localhost:3001/v1/notes
   - phpMyAdmin: http://localhost:8080
5. Para parar e remover os containers: `docker compose down`

> Na primeira execução, aguarde `db` e `api` ficarem `healthy` no `docker compose ps` antes de acessar o `/health`.

## Descrição

SmartNotes é uma API REST para gerenciar notas pessoais, desenvolvida com Node.js, Express e TypeScript e organizada em rotas separadas.

## Itens de configuração

| Item | Arquivo / pasta |
| --- | --- |
| Código-fonte | `backend/src/` |
| Dependências e scripts | `backend/package.json` |
| Versões exatas das dependências | `backend/package-lock.json` |
| Configuração do TypeScript | `backend/tsconfig.json` |
| Modelo de dados | `backend/prisma/schema.prisma` |
| Configuração do Prisma | `backend/prisma.config.ts` |
| Migrations do banco | `backend/prisma/migrations/` |
| Variáveis de ambiente (modelo) | `backend/.env.example` |
| Dockerfile (multi-stage) | `backend/Dockerfile` |
| Arquivos ignorados pelo Docker | `backend/.dockerignore` |
| Docker Compose | `backend/compose.yml` |
| Workflows do GitHub Actions | `.github/workflows/` (`print-name.yml`, `quality.yml`, `tests.yml` e `build.yml`) |
| Testes | `backend/src/utils/prices.test.ts`, `backend/vitest.config.ts` e `backend/.env.tests` |
| Templates de issue | `.github/ISSUE_TEMPLATE/` (`bug_report.md` e `feature_request.md`) |
| Linter (ESLint) | `backend/eslint.config.mjs` |
| Formatador (Prettier) | `backend/.prettierrc` e `backend/.prettierignore` |
| Arquivos ignorados pelo Git | `.gitignore` e `backend/.gitignore` |
| Documentação | `README.md` e `docs/gerencia-de-mudancas.md` |
| Scripts de build e execução | `start`, `start:prod`, `dev`, `build`, `lint` e `format` em `backend/package.json` |

## Observações

- No `Dockerfile`, o `npx prisma generate` recebe uma `DATABASE_URL` fictícia, porque o Prisma 6 exige essa variável mesmo só para gerar o client. Ela vale apenas durante o build e não é um segredo.
- O script `start` roda em modo de desenvolvimento (`tsx watch`) e o `start:prod` roda o código compilado em `dist/`.
