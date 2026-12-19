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
