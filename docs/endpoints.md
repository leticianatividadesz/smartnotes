# Endpoints da API

Os endpoints de notas respondem sob o prefixo `/v1`. O endpoint de saúde fica na raiz.

## Saúde: `/health`

| Método | Rota | Descrição | Respostas |
| --- | --- | --- | --- |
| GET | `/health` | Informa que a API está no ar (usado pelo healthcheck do Docker Compose) | 200 |

Exemplo de chamada:

```bash
curl -s localhost:3001/health
```

Resposta 200:

```json
{ "status": "ok" }
```

## Notas: `/v1/notes`

| Método | Rota | Descrição | Respostas |
| --- | --- | --- | --- |
| GET | `/v1/notes` | Retorna todas as notas | 200 |
| POST | `/v1/notes` | Cria uma nota | 201, 400 (dados inválidos) |
| GET | `/v1/notes/:id` | Retorna uma nota pelo id | 200, 404 |
| PUT | `/v1/notes/:id` | Atualiza uma nota | 200, 400 (dados inválidos), 404 |
| DELETE | `/v1/notes/:id` | Remove uma nota | 204, 404 |

## Corpo das requisições (POST e PUT)

```json
{
  "title": "Minha nota",
  "content": "Conteúdo da nota"
}
```

O `title` deve ter entre 1 e 100 caracteres, e o `content` não pode ser vazio.
