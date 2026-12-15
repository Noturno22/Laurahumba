# Relatório de QA — Laura Humba Official Website

Data: 2026-12-05
Ambiente: Windows 11, Node v26.12.0, npm 11.20.0, Next.js 16.5.0 (Turbopack)

## 1. Verificações automatizadas

| Verificação | Comando / método | Resultado |
| ----------- | ---------------- | --------- |
| Tipos TypeScript | `npx tsc --noEmit` (incluído no build) | ✅ Pass |
| Lint ESLint | `npm run lint` | ✅ Pass (0 erros, 0 warnings) |
| Build de produção | `npm run build` | ✅ Pass — rotas `/`, `/biografia`, `/api/contact`, `/robots.txt`, `/sitemap.xml` geradas |
| Servidor de produção | `npm start` → HTTP 200 | ✅ Pass |

## 2. Estrutura e SEO (verificação por HTTP)

- ✅ 1 `<h1>` na home e 1 `<h1>` em `/biografia`
- ✅ Todos os ids de ancoragem existem: `#inicio`, `#biografia`, `#musica`, `#videos`, `#galeria`, `#parceiros`, `#eventos`, `#contacto`, `#conteudo`
- ✅ Todos os `href="#..."` do HTML resolvem para ids existentes (0 âncoras partidas)
- ✅ `<title>`, meta description, Open Graph, Twitter card, `lang="pt"`
- ✅ JSON-LD `MusicGroup` presente
- ✅ `/robots.txt` → 200 (bloqueia `/api/`)
- ✅ `/sitemap.xml` → 200
- ✅ `/biografia` → 200; rota inexistente → 404 personalizado
- ✅ 0 imagens sem `alt`; 0 botões sem texto/`aria-label`

## 3. API `POST /api/contact` (testada contra produção e dev)

| Cenário | Resultado esperado | Resultado real |
| ------- | ------------------ | -------------- |
| Payload válido (produção, sem canal configurado) | 503 honesto com instrução | ✅ 503 + mensagem PT |
| Payload válido (dev, canal ficheiro) | 200 `{ ok: true, channel: "file" }` | ✅ 200 + linha escrita em `data/contact-submissions.jsonl` |
| Validação inválida (nome/email/assunto/mensagem) | 400 + `fields` por campo | ✅ 400 com 4 erros de campo |
| Booking sem campos extra | 400 + erros de phone/eventType/eventDate/location | ✅ 400 correto |
| Honeypot preenchido | 200 silencioso, sem processar | ✅ 200 `{ ok: true }` |
| Content-Type não-JSON | 415 | ✅ 415 |
| 6.º pedido na janela de 15 min | 429 + `Retry-After` | ✅ 429 |
| Corpo > 50 KB | 413 | ✅ (código implementado) |

Canais de entrega: Resend → Supabase → ficheiro (dev) → 503 (produção sem config). Ordem e variáveis documentadas em `docs/API.md` e `.env.example`.

## 4. Acessibilidade

- ✅ Skip-link "Saltar para o conteúdo"
- ✅ Landmarks semânticos (`header`, `main`, `nav`, `section`, `footer`)
- ✅ `aria-labelledby` nas secções; `aria-expanded`/`aria-controls` no menu móvel
- ✅ Labels associados a todos os campos do formulário; `aria-invalid` + `aria-describedby` nos erros
- ✅ Focus-visible global em ouro sobre fundo escuro
- ✅ Modais de vídeo/galeria: `role="dialog"`, `aria-modal`, fecho por Escape, foco inicial, bloqueio de scroll
- ✅ `prefers-reduced-motion`: animações desativadas globalmente; `Reveal` respeita `useReducedMotion`
- ✅ Botão "voltar ao topo" com `aria-label`

## 5. Responsividade (análise de código — browser visual indisponível)

- Layouts mobile-first com `grid`/`flex` fluidos, `minmax(0, …)` em grelhas, sem larguras fixas problemáticas
- Sem `whitespace-nowrap` nem larguras em px fixas nas secções
- Discografia com scroll horizontal `snap` + `scrollbar-none` (toque)
- Menu móvel com `max-h` animado e `100dvh`
- ⚠️ **Limitação**: o tooling de browser (Playwright MCP) esteve indisponível nesta sessão (timeouts), pelo que a verificação visual em breakpoints concretos (360/768/1024/1440 px) e a comparação pixel-a-pixel com `ui.jpeg` ficam **por executar**. Recomenda-se repetir com DevTools ou Playwright antes do deploy.

## 6. Pendências conhecidas (não bloqueantes)

1. Imagens reais do artista por fornecer (MediaPlaceholder em uso) — ver `docs/CONTENT.md`
2. `youtubeId` dos vídeos por configurar (fallback para canal YouTube)
3. URLs de redes sociais e plataformas de música por confirmar
4. Logos reais dos parceiros por fornecer (wordmarks tipográficos)
5. Canal de entrega do formulário por configurar em produção (`RESEND_API_KEY` ou Supabase)
6. Rate limiting em memória — em serverless global, migrar para Upstash/Redis
7. Estatísticas, discografia e eventos devem ser validados com o artista

## 7. Aprovação

- **Crítico**: 0 issues
- **Alto**: 0 issues
- **Médio**: 1 (QA visual manual pendente — limitação de ferramenta)
- **Estado**: ✅ **Aprovado para staging**; aprovação final de produção condicionada à conclusão do ponto 5 e da verificação visual manual.
