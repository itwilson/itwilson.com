# itwilson.com

Ian Wilson's personal site. Next.js (App Router), TypeScript and Tailwind CSS, hosted on Vercel.

## Run it

Needs Node 24 or newer and pnpm. The pnpm version is pinned in `package.json`.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Set up the contact form

Messages are sent through [Resend](https://resend.com). Copy `.env.example` to `.env.local`, fill it in, and set the same variables in Vercel. Without them the form shows its "didn't send" message.

## Set up Artificial Ian

`/api/artificial-ian` calls Claude through [Vercel's AI Gateway](https://vercel.com/docs/ai-gateway). On Vercel it signs in by itself; the team needs AI Gateway credits. To use it on your machine, put an `AI_GATEWAY_API_KEY` in `.env.local`. Its instructions are in `content/artificial-ian/system-prompt.md`, and it knows what is in `content/ian.md`, `content/resume.ts` and `content/projects/`.

## Site metrics

[Web Analytics](https://vercel.com/docs/analytics) counts visitors and page views, and [Speed Insights](https://vercel.com/docs/speed-insights) scores how fast pages feel. Both load from `app/layout.tsx`, and the results are in the Vercel dashboard. Web Analytics has to be turned on there first.

## Update the resume PDF

The resume page and the PDF both come from `content/resume.ts`. After changing it, run `pnpm resume:pdf` and commit the new file. It needs Google Chrome.

## Check it

```bash
pnpm lint
pnpm typecheck
pnpm build
```

CI runs all three on every pull request.

## Find your way around

- `HANDOFF.md`: the full spec and build order
- `design/`: the approved prototypes, assets and design tokens
- `content/`: page content and Artificial Ian's source material
- `app/globals.css`: turns the tokens in `design/tokens.css` into Tailwind utilities
