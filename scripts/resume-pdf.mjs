// Makes public/ian-wilson-resume.pdf from content/resume.ts.
// Run `pnpm resume:pdf` after changing the resume. It needs Google Chrome; set
// CHROME if it isn't in the usual place on a Mac.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { links } from "../content/links.ts";
import {
  education,
  industries,
  recognition,
  research,
  roles,
  toolkit,
} from "../content/resume.ts";
import { steps } from "../content/steps.ts";

const CHROME =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = path.join(import.meta.dirname, "..");
const output = path.join(root, "public/ian-wilson-resume.pdf");

const text = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const each = (items, render) => items.map(render).join("");
const readable = (url) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");
const link = (url) => `<a href="${url}">${readable(url)}</a>`;

const role = ({ org, title, years, steps: used, bullets }) => `
  <article>
    <div class="row">
      <div>
        <h3>${text(title)}</h3>
        <p class="org">${text(org)}, <span class="years">${text(years)}</span></p>
      </div>
      <div class="steps" role="img" aria-label="Steps: ${steps
        .filter(({ id }) => used.includes(id))
        .map(({ name }) => name)
        .join(", ")}">
        ${each(steps, ({ id }) => `<i class="${used.includes(id) ? "on" : ""}"></i>`)}
      </div>
    </div>
    <ul>${each(bullets, (bullet) => `<li>${text(bullet)}</li>`)}</ul>
  </article>`;

const fact = ({ years, name, detail }) => `
  <div class="fact">
    <p><strong>${text(name)}</strong>, <span class="years">${text(years)}</span></p>
    <p class="muted">${text(detail)}</p>
  </div>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Ian Wilson, resume</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Archivo:wght@400;500&family=Archivo+Narrow:wght@500&display=block">
<style>
${readFileSync(path.join(root, "design/tokens.css"), "utf8")}
/* The tokens are for the dark site. This is for white paper. */
:root { color-scheme: light; }
@page { size: letter; margin: 0.55in 0.6in; }
* { margin: 0; box-sizing: border-box; }
body { font: 400 10pt/1.45 var(--font-body); color: var(--color-ink); -webkit-print-color-adjust: exact; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 700; text-transform: uppercase; letter-spacing: var(--tracking-display); line-height: 1.1; break-after: avoid; }
h1 { font-size: 34pt; line-height: 1; }
h2 { font-size: 14pt; }
h3 { font-size: 11.5pt; }
a { color: inherit; }
ul { padding-left: 1.1em; }
li::marker { color: var(--color-accent-deep); }
header { display: flex; justify-content: space-between; align-items: flex-end; padding-bottom: 12pt; }
header p { font-size: 11.5pt; padding-top: 5pt; }
address { font-style: normal; text-align: right; }
.row { display: grid; grid-template-columns: 1fr 3.4in; align-items: center; column-gap: 0.25in; }
.head { border-top: 2.25pt solid; border-bottom: 0.75pt solid var(--color-rule); padding: 6pt 0; }
.steps { display: grid; grid-template-columns: repeat(8, 1fr); justify-items: center; text-align: center; }
.steps span { font: 500 7.5pt/1.2 var(--font-outlier); }
.steps i { width: 10pt; height: 10pt; border: 0.75pt solid var(--color-rule); }
.steps i.on { background: var(--color-accent); border-color: var(--color-accent); }
article { padding: 9pt 0; border-bottom: 0.75pt solid var(--color-paper); break-inside: avoid; }
article ul { padding-top: 3pt; }
.org { font-weight: 500; }
.years { font-family: var(--font-outlier); font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; }
.muted { color: var(--color-muted); }
section { break-inside: avoid; }
section > h2 { border-top: 2.25pt solid; padding: 6pt 0; }
strong { font-weight: 500; }
.columns { display: grid; grid-template-columns: 1fr 1fr; gap: 14pt 0.35in; padding-top: 16pt; }
.toolkit { break-before: page; }
.tools { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.25in; }
.fact { padding-bottom: 6pt; }
</style>
</head>
<body>
<header>
  <div>
    <h1>Ian Wilson</h1>
    <p>UX and service designer, product expert and engineer.</p>
  </div>
  <address>
    Kansas City<br>
    ${link("https://itwilson.com/contact")}<br>
    ${link(links.linkedin)}
  </address>
</header>
<main>
  <div class="row head">
    <h2>Eight steps, one career</h2>
    <div class="steps">${each(steps, ({ short }) => `<span>${short}</span>`)}</div>
  </div>
  ${each(roles, role)}
  <section class="toolkit">
    <h2>The toolkit, by step</h2>
    <div class="tools">${each(
        toolkit,
        ({ range, tools }) =>
          `<div><strong>${text(range)}</strong><p class="muted">${text(tools.join(", "))}</p></div>`,
      )}</div>
  </section>
  <div class="columns">
    <section><h2>Education</h2>${each(education, fact)}</section>
    <section><h2>Recognition</h2><ul>${each(recognition, (item) => `<li>${text(item)}</li>`)}</ul></section>
    <section><h2>Research</h2>${each(research, fact)}</section>
    <section><h2>Industries</h2><p>${text(industries.join(", "))}</p></section>
  </div>
</main>
</body>
</html>`;

const folder = mkdtempSync(path.join(tmpdir(), "resume-"));
try {
  const page = path.join(folder, "resume.html");
  writeFileSync(page, html);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      `--user-data-dir=${path.join(folder, "chrome")}`,
      "--virtual-time-budget=8000",
      "--no-pdf-header-footer",
      `--print-to-pdf=${output}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore", timeout: 45_000 },
  );
} finally {
  rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
console.log(`Saved ${path.relative(root, output)}`);
