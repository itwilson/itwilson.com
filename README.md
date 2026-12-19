# itwilson.com

Ian Wilson's personal site. Next.js (App Router), TypeScript and Tailwind CSS, hosted on Vercel.

## Run it

Needs Node 24 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run lint
npm run typecheck
npm run build
```

CI runs all three on every pull request.

## Find your way around

- `HANDOFF.md`: the full spec and build order
- `design/`: the approved prototypes, assets and design tokens
- `content/`: page content and Artificial Ian's source material
- `app/globals.css`: turns the tokens in `design/tokens.css` into Tailwind utilities
