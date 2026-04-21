# Deanin — Landing Page

Landing page da clínica/salão **Deanin**, construída em **Next.js 16 (App Router)** + **Tailwind CSS 4**, e publicada na Vercel com pipelines automáticas para `beta` (preview) e `prd` (produção).

## Stack

- [Next.js 16](https://nextjs.org) — App Router
- React 19
- Tailwind CSS 4
- TypeScript
- pnpm

## Desenvolvimento local

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

```
src/
  app/
    page.tsx                # Landing page (Server Component)
    landing-interactions.tsx  # Nav scrolled, scroll-reveal, parallax (Client)
    globals.css             # Tokens + estilos da landing
    layout.tsx              # Cormorant Garamond + DM Sans via next/font
public/assets/              # Logos (SVG)
.github/workflows/          # CI/CD (beta + prd)
```

## Deploy (Vercel)

O repositório tem dois workflows no GitHub Actions:

| Gatilho                        | Workflow              | Ambiente Vercel |
| ------------------------------ | --------------------- | --------------- |
| `pull_request` → `main`        | `preview-beta.yml`    | **beta** (preview) |
| `push` → `main` (merge do PR)  | `production.yml`      | **prd** (production) |

Quando um PR é aberto/atualizado, o workflow `preview-beta` faz deploy como preview na Vercel e comenta a URL no PR. Quando o PR é mergeado para `main`, o workflow `production` promove para produção.

### Configuração inicial (uma vez)

1. Link local com a Vercel para obter os IDs:

   ```bash
   pnpm dlx vercel@latest link
   ```

   Isso cria `.vercel/project.json` (ignorado pelo git) com `orgId` e `projectId`.

2. Cadastre os secrets no GitHub (`Settings → Secrets and variables → Actions`):

   | Secret              | Origem                                                         |
   | ------------------- | -------------------------------------------------------------- |
   | `VERCEL_TOKEN`      | [vercel.com/account/tokens](https://vercel.com/account/tokens) |
   | `VERCEL_ORG_ID`     | `.vercel/project.json` → `orgId`                               |
   | `VERCEL_PROJECT_ID` | `.vercel/project.json` → `projectId`                           |

3. (Opcional) Em `Settings → Environments`, crie `beta` e `production` para exigir aprovação manual antes do deploy.

### Domínios

Na dashboard da Vercel você pode apontar um domínio customizado para **Production** (ex: `deanin.com.br`) e o alias de preview fica automático por deployment (`deanin-<hash>.vercel.app`).
