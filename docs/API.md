# API — Formulário de Contactos

## `POST /api/contact`

Endpoint responsável pelo processamento seguro de mensagens de contacto, pedidos de booking e pedidos de parceria.

### Content-Type

`application/json`

### Campos

| Campo        | Tipo   | Obrigatório | Descrição                                             |
| ------------ | ------ | ----------- | ----------------------------------------------------- |
| `name`       | string | Sim         | Nome completo (2–100 caracteres)                      |
| `email`      | string | Sim         | Email válido (formato RFC simples, máx. 200)          |
| `subject`    | string | Sim         | `contact` \| `booking` \| `partnership`               |
| `message`    | string | Sim         | Mensagem (10–5000 caracteres)                         |
| `website`    | string | Não         | Honeypot antispam — deve vir sempre vazio             |
| `phone`      | string | Booking     | Telefone (7–30 caracteres)                            |
| `eventType`  | string | Booking     | Tipo de evento (2–120 caracteres)                     |
| `eventDate`  | string | Booking     | Data no formato `YYYY-MM-DD`                          |
| `location`   | string | Booking     | Localização do evento (2–160 caracteres)              |

Os campos de booking são validados apenas quando `subject === "booking"`.

### Proteções

- **Honeypot**: o campo `website` preenchido devolve `200 { ok: true }` sem processar (bait para bots).
- **Rate limiting**: máximo de 5 pedidos por IP em 15 minutos (janela em memória; em produção serverless use Upstash/Redis para escala global). Responde `429` com `Retry-After`.
- **Limite de corpo**: 50 KB (`413` acima disso).
- **Validação de schema** em servidor: `400` com `fields` por campo inválido.

### Respostas

| Status | Corpo                                                        | Quando                                  |
| ------ | ------------------------------------------------------------ | --------------------------------------- |
| `200`  | `{ ok: true, channel: "resend" \| "supabase" \| "file" }`    | Entregue com sucesso                    |
| `200`  | `{ ok: true }`                                               | Honeypot acionado (descartado)          |
| `400`  | `{ ok: false, error, fields? }`                              | JSON inválido ou validação falhou       |
| `413`  | `{ ok: false, error }`                                       | Corpo demasiado grande                  |
| `415`  | `{ ok: false, error }`                                       | Content-Type não é JSON                 |
| `429`  | `{ ok: false, error }` + `Retry-After`                       | Rate limit atingido                     |
| `502`  | `{ ok: false, error }`                                       | Falha no canal de entrega               |
| `503`  | `{ ok: false, error }`                                       | Nenhum canal configurado em produção    |

### Canais de entrega (variáveis de ambiente)

Ordem de prioridade:

1. **Resend (email)** — `RESEND_API_KEY` + `CONTACT_TO_EMAIL`
2. **Supabase (PostgreSQL)** — `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (schema em `docs/supabase-schema.sql`)
3. **Ficheiro local** — apenas em desenvolvimento (`NODE_ENV !== "production"`), append em `data/contact-submissions.jsonl`
4. **Nenhum** — em produção responde `503` com mensagem honesta ao utilizador

Ver `.env.example` para a configuração completa.
