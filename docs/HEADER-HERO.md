# Atualização do Header e Hero (home) — alinhamento com a referência

Data: 2026-12-06
Ficheiros de referência: `home.png` (parte de cima), `ui.jpeg` (referência completa)

## Objetivo

O header e o hero da home não correspondiam ao design de referência. Ambos foram
reescritos para replicar a estrutura, tipografia e cores da referência.

## Alterações

### Header — `src/components/layout/Header.tsx`

| Antes | Depois (referência) |
| --- | --- |
| Monograma em caixa com coroa `♛` e "LAURA / HUMBA" ao lado | Logo vertical: coroa (`GiCrown`) + monograma **LH** dourado + "LAURA HUMBA" por baixo |
| Nav centrada no meio da barra | Nav encostada ao logo (logo → nav → redes/CTA) |
| Redes sociais e CTA na mesma linha | Redes sociais em cima, botão **Ouvir Música ▶** em baixo à direita |
| Altura fixa `h-20` | `h-24` (mobile) / `h-28` (desktop) |
| Sublinhado do ativo `h-px` | Sublinhado `h-0.5` com mais offset |

- Nav usa `lg:self-start lg:mt-7` e o bloco direito `lg:mt-8` para alinhar as
  redes sociais com a linha da nav (como na referência).
- Botão do header passa de `text-xs uppercase` para `text-sm font-semibold` com `▶`.
- Menu móvel: `max-h` atualizado para `100dvh - 6rem` (novo header `h-24`).

### Hero — `src/components/sections/HeroSection.tsx`

| Antes | Depois (referência) |
| --- | --- |
| Grelha 2 colunas com retrato em cartão à direita | Foto full-bleed à direita (70% desktop) com fusão para preto |
| Fundo só com gradientes radiais | Stage lights roxo/azul + foto escurecida (tom de palco) |
| Título linha 1 branco / linha 2 gold | **LAURA** gold-gradient / **HUMBA** branco |
| Citação em bloco de destaque à direita | Citação em script + assinatura com swash (canto superior direito) |
| Sem elemento inferior | Curva dourada (`svg` + glow) no fundo do hero |

- Overlay da foto (`photoFade`): camada plana de escurecimento (30%), vinheta à
  direita, fusão 90° para preto à esquerda e desvanecimento 180° em cima/em baixo.
- Botões: gold `▶ Assistir Vídeo` + outline branco `Conhecer Mais ▾`
  (nova variante `outline-light` em `src/components/ui/Button.tsx`).
- Citação oculta abaixo de `lg` (mobile).

### Conteúdo e configuração

- `src/lib/content.ts` — `hero.portrait` trocado para `/gallery/reel-frame.jpg`
  (a `reel-cover.jpg` tinha o botão de play queimado na imagem).
- `src/lib/config.ts` — adicionado **Spotify** às redes sociais.
- `src/app/globals.css` — `scroll-padding-top: 6.5rem` (novo header).

## Verificação

- `npx tsc --noEmit` ✅
- `npm run lint` ✅
- Comparação visual em 1366×561/679/800 e 390×844 (desktop + mobile) ✅
- Posições do DOM medidas e comparadas com a referência (logo, nav, redes,
  título, citação, botões) — desvios ≤ ~20px
- Header no estado scrollado (`bg-ink/95 backdrop-blur-md`) ✅

## Pendências (para ficar 1:1 com a referência)

1. **URLs de TikTok e X** — a referência mostra 5 ícones; atualmente só há
   YouTube, Instagram e Spotify.
2. **Foto wide da artista** para o hero — a atual (`reel-frame.jpg`, 640×1136) é
   um retrato de pé e é ampliada ~1.5×; a referência usa uma foto de palco em
   formato landscape. Enquanto não houver foto melhor, manter esta.
3. Conteúdo de exemplo da referência (nome "Cláudia Mendes", citações, estatísticas)
   mantém-se o de Laura Humba — a referência é apenas o design.
