---
name: William Gorino Advogados
description: Landing page institucional de advocacia previdenciária e trabalhista, atendimento nacional (tema gorino)
colors:
  ink: "#0a0a0a"
  accent: "#e3b23c"
  alert: "#d0392c"
  paper: "#f7f4ec"
  soft: "#e2d9c4"
typography:
  display:
    fontFamily: "Archivo Black, Arial, sans-serif"
    fontSize: "clamp(34px, 6.4vw, 88px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0"
    textTransform: "uppercase"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.22em"
rounded:
  pill: "100px"
spacing:
  section: "9vw 6-8vw"
components:
  button-primary:
    backgroundColor: "#e3b23c"
    textColor: "#0a0a0a"
    padding: "17px 22px"
  ticker:
    backgroundColor: "#0a0a0a"
    textColor: "#e3b23c"
    borderColor: "#e3b23c"
  whatsapp-float:
    backgroundColor: "#1c9d58"
    textColor: "white"
    rounded: "{rounded.pill}"
    padding: "15px 20px"
---

# Design System: William Gorino Advogados

Variante **gorino** — identidade própria dentro do template compartilhado de sites de advocacia, criada para não repetir a composição de nenhum site irmão (em especial o tema "onyx" itálico e centralizado usado por Baptista & Carvalho).

## O que muda em relação ao template base

- **Tipografia de impacto**: Archivo Black em caixa alta para todos os títulos (hero, manifesto, seções, depoimento), no lugar da serifada itálica "Playfair Display" usada pelo tema onyx padrão.
- **Marquee/ticker contínuo**: faixa preta com borda dourada logo abaixo do hero, texto rolando infinitamente ("PESADELO DO INSS · DEFESA TRABALHISTA · ATENDIMENTO EM TODO O BRASIL · ..."), pausa com `prefers-reduced-motion`.
- **Seções numeradas 01-07**: cada bloco da página (manifesto, diferenciais, atuação, números, escritório, processo, contato) é numerado sequencialmente; dentro de "diferenciais" há 7 itens numerados 01-07, inspirado no ritmo de portfólios de alto impacto.
- **Contadores animados**: seção "04 · Números" com 3 métricas reais (seguidores no Instagram, estados atendidos, % de atendimento online) que contam de 0 até o valor final via `IntersectionObserver` + `requestAnimationFrame`, sem bibliotecas externas.
- **Reveal por scroll em JS**: `IntersectionObserver` aplica a classe `inview` aos elementos `.reveal` quando entram na tela (com fallback seguro: sem JS, o conteúdo permanece visível; com JS mas sem `animation-timeline`, a transição CSS cobre o efeito).
- **Paleta**: preto quase puro (#0a0a0a) + dourado mais vibrante (#e3b23c) que o onyx padrão, com um vermelho de urgência (#d0392c) reservado para pequenos destaques — mais alto contraste e mais "combativo".

Fotos reais mantidas: `public/hero.png` (fachada preta e dourada) no hero, `public/detail.jpg` (retrato do Dr. William Gorino) na seção "O Escritório", sem filtro de saturação reduzida (cor real, sem o tratamento acinzentado do template base).
