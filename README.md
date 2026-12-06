# Dra. Mariana Santos — Odontologia

Site institucional da Dra. Mariana Santos, dentista em Prata, Minas Gerais.
Estilo suave e acolhedor, nas cores da logo dela: verde menta, rosa blush,
bege quente e marrom cacau.

## Stack

Vite + React 19 + TypeScript + Tailwind CSS 4, com scripts via bun —
mesmo padrão dos projetos Lovable (ex.: hnexus).

## Rodar localmente

```bash
bun install
bun dev        # http://localhost:5173
bun run build  # tsc + vite build
bun test       # testes de dados (bun:test)
bun run lint   # oxlint
```

## Estrutura

- `index.html` — título, meta description e fontes (Fraunces + DM Sans)
- `public/logo.webp` — logo final da Dra. Mariana (versão forte)
- `src/App.tsx` — composição das seções
- `src/lib/site-data.ts` — **todos os dados do site em um só lugar**
  (serviços, FAQ, WhatsApp, Instagram, cidade)
- `src/components/` — Header, Hero, Sobre, Servicos, ComoFunciona,
  Depoimentos, Faq, Contato, Footer

## Dados reais (confirmados em 06/12/2026)

- WhatsApp: +55 34 99677-0317 → https://wa.me/5534996770317
- Instagram: @dra.marianassantos_ → https://www.instagram.com/dra.marianassantos_/
- Cidade: Prata, Minas Gerais

## Ainda como `[a definir]` — NÃO inventar

- Endereço completo do consultório
- CRO
- Horário de atendimento
- Valores e formas de pagamento
- Depoimentos (a seção existe, mas vazia — só entram depoimentos reais,
  enviados pela Dra. Mariana com autorização de quem escreveu)

## Publicação

O código está pronto para subir no GitHub e conectar no Lovable
(que sincroniza o repositório com o projeto, como no hnexus).
Publicar no Lovable consome créditos — o workspace "Helder's Lovable"
estava sem créditos em 05/12/2026.
