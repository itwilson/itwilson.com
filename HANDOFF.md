# itwilson.com: build handoff

Ian Wilson's personal site, rebuilt from scratch. It has two jobs: promote Ian for employed roles, and bring in a few side projects a year. The design is final ("version I"); content is partly placeholder and will be filled in during the build.

**Readers:** product owners, design technologists, entrepreneurs and hiring managers.
**Positioning:** Ian is a UX and service designer, a product expert and an engineer. He takes products from zero to one. Never present him as only an engineer.
**Tagline:** "Ideas change the world. I make them real."
**Thread:** "From full stack to full process."

---

## 1. Stack

| Layer | Choice |
|---|---|
| App | Next.js (App Router), TypeScript |
| Hosting | Vercel |
| Artificial Ian | Vercel AI SDK behind a Next.js route, a light model (Claude Haiku 5.5) through Vercel's AI Gateway, with every note in the prompt |
| Fonts | `next/font/google`: Oswald 700, Archivo 400/500 (+ italic 400), Archivo Narrow 500 |
| Styling | Tailwind CSS, using only the tokens in `design/tokens.css` |

Ian's email and phone number must never appear on the site, in the page source, or in Artificial Ian's knowledge base. Contact goes through the form only.

---

## 2. What is in this package

```
HANDOFF.md                     this spec
CLAUDE.md                      starter instructions for the repo
design/tokens.css              every colour, size, space, easing and font token
design/prototype/*.dc.html     the four approved pages, working prototypes (see 2.1)
design/assets/                 portrait photo and Ian's low-poly portrait (placeholders, see 9)
content/projects/*.md          one source document per project (stubs to fill)
content/artificial-ian/        the agent's instructions and its answer contract
```

### 2.1 Reading the prototypes

The `.dc.html` files come from a design canvas. Treat them as the visual and behavioural reference, not as code to copy line for line.

- Each file is HTML plus a `<style>` block inside `<helmet>`, then a `<script type="text/x-dc">` holding a `class Component extends DCLogic` with `renderVals()`.
- `{{name}}` is a value from `renderVals()`. `<sc-for list="{{x}}" as="i">` is a loop and `<sc-if value="{{x}}">` is a conditional.
- Events are written `onClick="{{fn}}"`, `onInput`, `onSubmit`, `onKeyDown`.
- Image URLs of the form `/_blob/<id>` map to files in `design/assets/`:
  - `2522b8ae…` → `ian-photo-placeholder.jpg`
  - `1f146466…` → `ian-lowpoly.jpg`
- The `/* Hallmark · … */` comments at the top of each style block are design-review notes. Drop them in the build.

The CSS in the prototypes is close to production quality. Port the rules, rename classes to suit your components, and keep the token names.

---

## 3. Design system (Formwork, night variant)

All tokens are in `design/tokens.css`. Rules that matter:

- **Colour:** the site is dark. Background `--night`, deeper panels `--night-deep`, raised surfaces `--night-2`, rules and borders `--night-3`, text `--night-ink`, secondary text `--night-muted`, one accent `--night-accent` (orange). No other hues.
- **Type:** headings in Oswald 700, uppercase, `--tracking-display`. Body in Archivo. Small labels, step numbers and counters in Archivo Narrow 500 with `font-variant-numeric: tabular-nums`. No tracked-out uppercase labels.
- **Shape:** square corners everywhere (`--radius-card: 0`). Hard offset shadows (`6px 6px 0` or `8px 8px 0` in the accent) instead of soft ones. The only rounded shapes are the Artificial Ian blob and sonar rings.
- **Background:** a faint dot grid (radial-gradient, 22px).
- **Buttons:** `.btn--primary` is orange with an ink border and a 3px bottom shadow that collapses on press. `.btn--ghost` is outlined. Every control has hover, active and `:focus-visible` states, and a minimum 44px target.
- **Motion:** `--ease-out`, `--ease-in`, `--ease-in-out`, and `--ease-launch` for the rocket. Animate only `transform`, `opacity`, `clip-path` and `stroke-dashoffset`, never width, height, top or left. Honour `prefers-reduced-motion` (see 8).
- **Copy rules:** no invented numbers or metrics. No middle dots or glued arrows as separators. No small headings above sections. Sentence case outside headings and buttons.

---

## 4. Pages

Nav on every page: wordmark "Ian Wilson" (home) on the left; "The work", "Resume", "Say hello" on the right. The current page's link is orange. There is no How I work page; the process lives in the film, the resume map and Artificial Ian.

Footer on every page: "© 2026 Ian Wilson, Kansas City." plus LinkedIn and GitHub links.

### 4.1 Home (`/`), prototype `I-Welcome.dc.html`

**Hero: one full-screen welcome moment.**
- The animation fills the space above a centred text block.
- "Explore with me" sits fixed at the bottom centre the whole time, with a down arrow that scrolls to the content below.
- A square pause/play button sits at the top right of the animation. It becomes "play again" at the end.
- See section 5 for the full film.

**Below the fold:**
1. **In flight:** three cards, the first one wider (5fr / 4fr / 4fr).
   - Each card has a small looping scene, title, organisation and one line.
   - Each has a "Now in 0N Step" label with an 8-segment progress rail: done steps filled, the current one filling in orange on a loop.
   - Each has an "Ask Artificial Ian" button that opens the chat already asking about that card.
   - The three cards:

     | Card | Organisation | Step | Scene |
     |---|---|---|---|
     | Skunkworks innovation | Thrivent | 06 Build | hammer and anvil |
     | Arcs | EnContext | 03 Ideate | fan of paths, one picked |
     | Artificial Ian | This site | 08 Measure & Iterate | line climbs past a goal and loops home |

2. **Keep exploring:** three large doors in a row: The work ("Six projects, start to finish."), Resume ("Where I learned each step."), Contact ("Got an idea, or a team? Say hello.").

### 4.2 The work (`/work`), prototype `I-Work.dc.html`
- **Header:** "The work, start to finish" with the line "Six projects, from a first question to a working product or pilot. One is still in discovery."
- **Filter buttons:** All, Thrivent, EnContext, dscout, Fjord. Projects from other organisations fade to 25% opacity rather than disappearing.
- **The six projects, in order:**
  1. Cobrowsing experience (Thrivent): wide feature card.
  2. Money Canvas growth (Thrivent)
  3. Arcs (EnContext)
  4. Piping (dscout)
  5. Pursuit of Excellence (Fjord)
  6. Nucleon (Fjord): wide feature card, mirrored with the text on the left.

  Projects 2 to 5 sit in a 2×2 grid between the two features.
- **Each card:** an image slot, organisation, title, one line, an "Ask Artificial Ian" button and a "Read the story" link to a case study page (`/work/[slug]`; design the case-study template from these cards and the resume's styles).
- **Planned:** add the same 8-square step map the resume uses to each project once Ian supplies the steps.

### 4.3 Resume (`/resume`), prototype `I-Resume.dc.html`
- **Header:** "Ian Wilson", "UX and service designer, product expert and engineer.", Download PDF and LinkedIn buttons, and "Kansas City. Open to the right conversation."
- **"Eight steps, one career":** a map with roles as rows and the eight steps as columns. Each step the role exercised is an orange square; the others show a small dark mark. The squares pop in on load, staggered.
  - **Step header:** the row of step buttons (01 Discover … 08 Measure) is sticky while the roles scroll and lets go after the last role. Clicking a step dims the roles that didn't use it; clicking it again clears the filter.
  - **Roles:** clicking a role toggles its bullets (the first role is open by default). Each open role has an "Ask Artificial Ian about this role" button.
- **Below the map:**
  - **Toolkit by step:** three cards: Shape it (01–03), Make it tangible (04–05), Ship and measure it (06–08).
  - **Facts:** Education, Research, Recognition and Industries, in four columns.
  - **"Seen enough to talk?":** a closing section with a Say hello button.
- **Print:** switches the tokens to black on white and hides the nav buttons, the closing call to action and the footer.

### 4.4 Say hello (`/contact`), prototype `I-Contact.dc.html`
- **Left column:** "Every idea starts at 01." with a lede, a small stage and a caption.
- **Right column:** the form.
- **Path choice:** three buttons, "An idea", "A role" and "Something else". The fields change with the choice:
  - **An idea:** message, plus an optional "Where is it now?" menu listing the eight steps.
  - **A role:** company, role (a link is fine), and a note about the team.
  - **Something else:** message only.
  - **Every path:** name and email are required.
- **The stage reacts as the form fills** (the visitor's note is the orange square):
  - **level 0:** grey square among faint marks. Caption "01 Pick a path to begin."
  - **level 1, path chosen:** sonar pings and the square turns orange. "01 Discover. A good start."
  - **level 2, name and a valid email:** crop marks close around it. "02 Define. Now I know who you are."
  - **level 3, message of 10+ characters:** a fan of paths draws, and the square travels the picked one. "03 Ideate. Plenty to start with."
  - **level 4, sent:** the rocket launches and the stage ends on "SENT." The form becomes "Thanks, {first name}." with "Your note is on its way. I usually reply within a day.", "Back to the start" and "Send another".
- **Validation:** runs on submit, with friendly messages under each field and `aria-invalid`. The submit button is never disabled.
- **Under the form:** "Not ready to write? Ask Artificial Ian about my work first." opens the chat.

### 4.5 Not found (404)
Not designed yet. Suggested: the film's style, an orange square alone on the dot grid, "Lost at 00." and a link home.

---

## 5. The welcome film (home hero)

**The story:** one orange square, "the idea", travels through all eight steps and turns into each one without a cut. It turns out to be Ian, then becomes Artificial Ian.

**The stage:**
- **Unit:** sizes use `--u = min(1cqw, 1.75cqh)` on a `container-type: size` element, so everything scales with the space available.
- **Centre:** the stage is centred at `--cx: 50%`, `--cy: 52%`.
- **Size bug to avoid:** the size container must be absolutely positioned inside a flex-growing wrapper. Making the container itself a flex item collapsed every shape to zero size in Chrome.

**The square:** one element that persists across every step. Each state sets its `transform` with transitions.

**Text:** the copy block under the stage crossfades between the opening, the current step (number, big name, one line) and the ending. Only the active layer takes up space, so the stage gets the rest.

| s | Beat | Duration (ms) | What happens |
|---|---|---|---|
| 0 | Opening | 2800 | Grey square among faint marks. Text: "I'm Ian Wilson. I design experiences and services, shape products, and build them." over "From full stack to **full process.**" (last two words orange) |
| 1 | Discover | 4200 | Three sonar pings from the square; marks blink by distance. At 2.2s the square turns orange and a lock frame snaps on. Big word switches to **FOUND.** at 2.7s |
| 2 | Define | 3000 | Four crop corners fly in and frame the square; marks outside the frame dim; an orange scope rectangle appears |
| 3 | Ideate | 3400 | Seven paths draw out from the square; the others fade and one turns orange; the square travels to its end |
| 4 | Validate | 3800 | A five-block stack wobbles; the weak middle block is knocked out to the right; the square slides in as the replacement (scaled 4×1) and the stack holds |
| 5 | Design & Architect | 3600 | Two tilted orbits ("experience", "system") swing into line around the square and turn orange |
| 6 | Build | 4400 | An anvil appears. The square lands rough (tilted 14°, squashed). A geometric hammer strikes three times; each strike squashes it, sparks fly, and it springs back straighter (14° → 9° → 3° → 0°). It settles as a solid orange block and the hammer lifts away |
| 7 | Ship | 4400 | The block shrinks into the rocket's square window. The background darkens, stars appear, the rocket launches (`--ease-launch`, delay 1.4s) with flame and smoke. Big word switches to **SHIPPED.** at 3.2s |
| 8 | Measure & Iterate | 4400 | A dashed goal line; a line climbs past it, loops back to the centre and finishes **above** the goal; the square reappears there and pings |
| 9 | Ending (rest) | — | The square grows into Ian's photo (orange hard shadow). At 2.4s a scan line sweeps down and the photo becomes the low-poly portrait while the frame morphs into a slowly shape-shifting blob with an orange outline. At 3.6s the caption appears: "**A**rtificial **I**an" (A and I orange) / "Ask me about my work and how I do it". Text: "Ideas change the world. / I make them real." (h1, two lines) |

**At the ending:**
- The portrait is clickable and opens the chat.
- **On hover:** an orange outline grows around the blob, and the caption's second line turns orange and underlined.
- The docked blob appears bottom right about 4.4s after the ending begins, so the face never shows twice at once.

**Playback:**
- **Pause and replay:** the film plays once and rests. Pause/play sits at the top right of the stage; at the end it becomes "play again" (reset to s = -1 with transitions off for one frame, then 0).
- **Pausing on its own:** the timer pauses when the hero is off-screen (IntersectionObserver, ratio > 0.35). Hovering the film does not pause it, because on a full-screen hero the mouse is almost always over it.
- **Planned, not in the prototype:**
  - Returning visitors land on the ending. Store a "seen" flag in `localStorage`, wrapped in try/catch.
  - "Explore with me" stays the skip for first-time visitors.
  - Optionally, a click on the stage skips to the ending.

**Planned, nice to have:** draw the low-poly portrait as SVG triangles. The facets can then assemble from the orange square at the ending, and "breathe" while Artificial Ian is answering, as its typing indicator.

---

## 6. Artificial Ian

An AI that answers questions about Ian's work and process. It speaks about Ian in the third person and never pretends to be him: the name, the low-poly portrait and the line "An AI that knows Ian's work. It isn't Ian." make that clear.

### 6.1 Interface (every page)
- **Blob:** docked bottom right: 72px (56px on phones), Ian's low-poly portrait inside a slowly morphing border-radius blob with a 3px orange outline.
- **Hint:** "Ask Artificial Ian" slides in beside the blob for about four seconds the first time it appears, then fades out. It is plain text, not a button.
- **Chat panel:** opens above the blob, 24rem wide (nearly full width on phones, max 72vh tall), with a hard orange shadow. It contains:
  - **Header:** the portrait, "Artificial Ian" (A and I orange), "An AI that knows Ian's work. It isn't Ian." and a close button.
  - **Message log:** newest at the bottom, `aria-live="polite"`.
  - **Suggested questions:** chips, which differ per page. They go once the first question is asked, to leave room for the answers.
  - **Input and Ask button.**
- **Closing:** the close button, Escape, or a click anywhere outside the panel (a transparent full-screen scrim).
- **Entry points that open the chat with a question already asked:** the In flight cards, the project cards, the resume roles, the portrait at the end of the film, and the contact page link.
- **Conversation persistence:** the conversation carries across pages within a visit. The prototype uses `sessionStorage` key `artificial-ian`, keeping the last 40 messages.
- **Accessibility:**
  - Move focus into the input when the chat opens and back to the blob when it closes.
  - Label the blob "Ask Artificial Ian, an AI, about Ian's work".
- **Thinking state:** show one while the answer streams.

### 6.2 Answer contract
The agent returns structured output, not free text:

```ts
type Answer = {
  text: string;      // the reply, plain sentences
  cta?: boolean;     // show the "Say hello" button (links to /contact)
  link?: "resume" | "work" | { href: string; label: string }; // optional follow-up link
  sources?: string[];// project slugs the answer drew on (for logging, not shown)
};
```

**When `cta` is set:**
- The notes don't cover the question, or the reply names no source. Fixed rules in `lib/artificial-ian/rules.ts` also catch set topics, so it doesn't rely only on the model choosing to say so.
- The question is about hiring or working together.
- The details are Ian's to share, such as internal Thrivent specifics.

The scripted answers in the prototypes (`answer(q)` in each page's script) show the intended voice and coverage. Use them as test cases.

### 6.3 Knowledge base
- One markdown file per project in `content/projects/` (stubs provided), plus `ian.md` (who he is, roles, process, what he's open to). They are small enough to send whole with each question, so there is no index.
- Keep email, phone, home address and anything private out of every file. The route also checks each reply for contact details before sending it.

### 6.4 Route and cost controls
- **Route:** `POST /api/artificial-ian` with `{ messages }`, streaming the response.
- **Cost controls:**
  - rate-limit per IP on the Vercel route
  - cap tokens per conversation and per reply
  - set a monthly budget on the AI Gateway, which stops requests when it runs out
  - log questions and answers to improve the knowledge base. They go to Supabase with email addresses and phone numbers removed, the text is cleared after 90 days, and the chat panel says so
- **Honesty:** the panel header says it "isn’t Ian, and it can be wrong".
- **State:** the conversation lives in `lib/artificial-ian/chat.ts`, outside React, so a button on any page can call `ask()`.

---

## 7. Contact form backend
- **Route:** `POST /api/contact` with `{ path, name, email, body, step?, company?, role? }`. It validates on the server too and sends Ian an email through a transactional provider, so his address stays server-side.
- **Spam:** a hidden honeypot field plus Cloudflare Turnstile or similar, and a rate limit on the route.
- **States:** show the thanks state only after the route succeeds. If sending fails, keep what they typed and show a retry message. The prototype skips the request; its `<form data-endpoint="">` marks where it goes.

---

## 8. Accessibility and motion
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the film starts on the ending (s = 9) and the loops run once. Keep the global reduce rule from the prototypes.
- **Off-screen:** pause the In flight card loops when they are off-screen, and let the blob settle after a few morph cycles.
- **Labels:** every animated scene is `aria-hidden`, with a text alternative on its container (the film has a full `aria-label` describing the story). The step rails use `role="img"` with labels like "Step 6 of 8, Build, in progress".
- **Focus:** `:focus-visible` outlines in `--night-accent` on everything interactive.
- **Contrast:** text on `--night` uses `--night-ink` or `--night-muted` only. Don't use `--night-3` for text.

---

## 9. Content still to supply

Placeholders in the prototypes are dashed-outline spans (`.fill`). They are:

**Home, In flight:**
- one line on the Thrivent skunkworks work (if shareable)
- one line on what Arcs does

**Projects, all six:**
- a one-line description
- the steps each used (for its step map)
- one image
- a case-study story

Ian has confirmed the Fjord projects are already scrubbed, and their content can come from the current itwilson.com portfolio. That page loads its projects with JavaScript, so read it in a real browser.

**Resume:**
- the three Thrivent Staff Engineer bullets
- the EnContext start year
- the Arcs line and milestone
- confirm the step mapping for each role
- the PDF file
- the LinkedIn URL

**Photos:**
- a final portrait: plain background, even light
- a matching low-poly version

The included photo and low-poly image are placeholders Ian provided.

**Links:** GitHub and LinkedIn in the footer.

---

## 10. Suggested build order
1. App shell: tokens, fonts, nav, footer, page routes, 404.
2. Resume and The work: static content from `content/`, the step map component (shared), filters.
3. Contact page with the stage component and `/api/contact`.
4. The welcome film as a self-contained client component, with reduced-motion and returning-visitor handling.
5. Artificial Ian: UI with scripted answers first (port the prototype's `answer()`), then the AI SDK route and the answer contract.
6. Page transitions (optional): use the View Transitions API so the orange square carries from page to page.
7. Link preview image (low-poly portrait plus headline), orange-square favicon, page titles and descriptions (see each prototype's `<title>` and meta description).
