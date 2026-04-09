# Triad Skins — Comunidade

Clone limpo da página `/comunidade` da [Triad Skins](https://triadskins.com.br), reconstruído em **Next.js 14** (App Router) sem dependência de WordPress ou Elementor.

## Stack

- **Next.js 14** — App Router, SSR/SSG
- **TypeScript**
- **CSS puro** (sem Tailwind, sem lib de UI)
- **Canvas API** — partículas animadas nativas

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy no Vercel

1. Faça push do repositório para o GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em **Add New Project**
3. Importe o repositório
4. Deixe todas as configurações padrão (Vercel detecta Next.js automaticamente)
5. Clique em **Deploy**

## Estrutura

```
triadskins/
├── app/
│   ├── globals.css       # todo o CSS da página
│   ├── layout.tsx        # metadados / SEO
│   └── page.tsx          # página principal (todas as seções)
├── components/
│   └── Particles.tsx     # animação de partículas canvas
├── next.config.js
├── package.json
└── tsconfig.json
```

## Imagens

As imagens são carregadas diretamente de `triadskins.com.br/wp-content/uploads/`.  
Para hospedar os assets no próprio repositório, baixe as imagens e coloque em `/public/images/`, depois atualize os caminhos em `page.tsx`.

## Personalização

| O que mudar | Onde |
|---|---|
| Link do WhatsApp | `app/page.tsx` → constante `WA_LINK` |
| Cores principais | `app/globals.css` → variáveis `:root` |
| Textos | `app/page.tsx` |
| Imagens | `app/page.tsx` → constante `BASE` |
