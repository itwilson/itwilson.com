# itwilson.com

Ian Wilson's personal site. Next.js (App Router) + TypeScript + Tailwind CSS on Vercel. The full spec is in `HANDOFF.md`, and the approved design is in `design/`.

## Ground rules
- The design in `design/prototype/` is approved. Match it; ask Ian before changing layout, copy or motion.
- Use the tokens in `design/tokens.css` for every colour, size, space, easing and font. Don't add new colours. They are exposed as Tailwind utilities in `app/globals.css` (`bg-night`, `text-lead`, `p-lg`); Tailwind's default scales are switched off.
- Never put Ian's email address or phone number in the site, its source or Artificial Ian's knowledge base.
- Don't invent facts, numbers or project details. Missing content stays a visible placeholder until Ian supplies it.
- Present Ian as a UX and service designer, product expert and engineer, never only an engineer. Write "EnContext" with that capitalisation.
- Artificial Ian talks about Ian in the third person, never claims to be him, and hands off to the contact page when unsure.
- Animate only transform, opacity, clip-path and stroke-dashoffset. Respect `prefers-reduced-motion`.
- Every interactive element needs hover, active and `:focus-visible` states and a 44px minimum target.

## Layout
- `app/`: routes `/`, `/work`, `/work/[slug]`, `/resume`, `/contact`, `/api/artificial-ian`, `/api/contact`
- `components/`: Nav, Footer, WelcomeFilm, StepRail, StepMap, `artificial-ian/` (the docked blob, ChatPanel, AskButton), ContactStage
- `content/projects/*.md`, `content/ian.md`: page content and Artificial Ian's retrieval source

## Commands
- `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm build`. CI runs the last three. Use pnpm, not npm or yarn.

@AGENTS.md
