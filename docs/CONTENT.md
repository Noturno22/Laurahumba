# Conteúdo do Site — Laura Humba

## 1. Visão geral

Todo o conteúdo editável do site está centralizado em dois ficheiros:

- **`src/lib/content.ts`** — conteúdo editorial (textos, secções, eventos, contactos, rodapé), exportado como `siteContent`.
- **`src/lib/config.ts`** — links e integrações externas (redes sociais, plataformas de música, URL do site, cores), exportado como `siteConfig`.

Alterar estes dois ficheiros atualiza o site inteiro — não é preciso tocar em componentes. A estrutura e validação dos campos estão definidas em `src/lib/types.ts` (tipo `SiteContent`).

Nota: existem também `siteContent.brand` (nome **Laura Humba**, monograma **LH**, tagline "A Voz que Inspira...") e `siteContent.nav` (8 itens de navegação por âncora).

---

## 2. Identidade e links reais

| Item | Valor | Fonte |
|---|---|---|
| Nome artístico | Laura Humba | YouTube / Instagram |
| Monograma | LH | — |
| Instagram | https://www.instagram.com/laura__humba/ | reel `Dbx_t_6IT3u` |
| YouTube | https://www.youtube.com/@laurahumbahumba3734 | canal oficial |
| Local | Luanda, Angola | títulos dos vídeos |
| Single real | **Toma Conta** (Jeje Almeida & Laura Humba, 2026) | DistroKid HyperFollow |
| Spotify (single) | https://open.spotify.com/album/38Cug3q7dIh9vuKynRkKVv | DistroKid |
| Apple Music | https://music.apple.com/us/album/toma-conta-single/1869547094 | DistroKid |
| Deezer | https://www.deezer.com/album/898474862 | DistroKid |
| Capa Toma Conta | `public/dist/toma-conta.jpg` | DistroKid |
| URL do site | `NEXT_PUBLIC_SITE_URL` → https://github.com/Noturno22/WEBartists | pedido do utilizador |

---

## 3. Inventário por secção

Legenda: ✅ real/funcional · ⚠️ por confirmar · 🕐 em branco (sem dados públicos)

### Hero / Biografia
- Títulos LAURA / HUMBA, monograma LH.
- Retratos: `hero.portrait` = `/gallery/reel-cover.jpg`, `biography.portrait` = `/gallery/reel-frame.jpg`.
- Stats honestas: +18 vídeos, single 2026, Luanda AO (sem prémios inventados).
- Citação: «Luanda minha banda!» (título de canção real).

### Discografia
- **Toma Conta** com capa e link Spotify.
- Singles do YouTube: Quando te conhecí, Makongo!, Luanda minha banda!, Saudades, Rasgado — ligam ao vídeo correspondente.

### Vídeos
- 18 vídeos reais do canal `@laurahumbahumba3734` com `youtubeId`, título e duração.
- Destaque: *Quando te conheci* (`0vmqRYptrTo`).

### Galeria
- 9 imagens reais em `public/gallery/` (reel + thumbs dos vídeos).

### Eventos / Parceiros
- 🕐 **Sem dados públicos verificados** — listas vazias com empty-state honesto. Preencher em `content.ts` quando houver datas/marcas confirmadas.

### Contacto
- 🕐 Telefone/email por definir (opcionais — o UI oculta campos vazios).
- Instagram `@laura__humba` e Luanda visíveis.
- Formulário funcional (precisa de `RESEND_API_KEY` ou `SUPABASE_*` em produção).

---

## 4. Como substituir imagens

1. Colocar ficheiros em `public/gallery/` ou `public/dist/`.
2. Definir o caminho em `src/lib/content.ts` (`src`, `cover`, `portrait`, `thumbnail`).
3. Imagens locais não precisam de `images.remotePatterns` no `next.config.ts`.

---

## 5. Configuração de vídeos

- `videos.featured.youtubeId` e `videos.items[i].youtubeId` — ID após `v=` no URL do YouTube.
- O ID atual do destaque é `0vmqRYptrTo`.
- Sem ID, o play abre o link do canal (`videos.cta`).

---

## 6. SEO

Definidos em `src/app/layout.tsx`:

- **Título:** `Laura Humba — A Voz que Inspira` (template: `%s | Laura Humba`).
- **Descrição:** herdada de `siteConfig.description`.
- **OG image:** `/gallery/reel-cover.jpg`.

---

## 7. Regras editoriais

1. **Nunca inventar factos, prémios, números ou datas.** Só publicar informação verificada.
2. **Tom:** sofisticado, emocional, profissional — PT (pt-PT / pt_AO), dourado sobre preto.
3. Manter `dateISO`/`dateLabel` sincronizados; URLs de `config.ts` sincronizadas com `content.ts`.
4. Revistar este inventário após qualquer alteração em `content.ts` ou `config.ts`.
