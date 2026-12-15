# Deploy — Laura Humba Official Website

## Requisitos

- Node.js ≥ 20.9 (recomendado 22 LTS)
- npm ≥ 10

## Instalação

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
```

Preencher `.env.local` (ver `docs/API.md` para os canais de entrega do formulário).

## Desenvolvimento

```bash
npm run dev
```

Abrir http://localhost:3000

## Verificações

```bash
npm run lint    # ESLint
npx tsc --noEmit   # tipos
npm run build   # build de produção (Turbopack)
npm start       # serve o build
```

## Deploy na Vercel

1. Importar o repositório em https://vercel.com/new
2. Framework preset: **Next.js** (detetado automaticamente)
3. Definir variáveis de ambiente do `.env.example` no painel (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` (domínio final, ex.: `https://claudiamendes.ao`)
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (ou `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)
4. Deploy

### Alternativa CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

## Deploy self-hosted (Node server)

```bash
npm run build
npm start
```

Servir atrás de Nginx/Caddy com HTTPS e `X-Forwarded-For` ativo (necessário para o rate limiting por IP).

## Após o deploy — checklist

- [ ] Substituir placeholders de conteúdo (ver `docs/CONTENT.md`)
- [ ] Colocar imagens reais em `public/images/` e atualizar `src/lib/content.ts`
- [ ] Configurar `youtubeId` dos vídeos
- [ ] Confirmar URLs das redes sociais e plataformas de música em `src/lib/config.ts`
- [ ] Testar o formulário de contactos de ponta a ponta
- [ ] Apontar o domínio e verificar `NEXT_PUBLIC_SITE_URL`
- [ ] Google Search Console → submeter `sitemap.xml`
- [ ] Testar em mobile, tablet e desktop
