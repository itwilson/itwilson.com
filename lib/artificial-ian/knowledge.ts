import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { industries, toolkit } from "@/content/resume";
import { steps } from "@/content/steps";
import { projectEntries } from "@/lib/projects";

// All the notes fit in one prompt, so there is no search step. If they ever
// outgrow that, this is the file to change.

function read(file: string) {
  return matter(fs.readFileSync(path.join(process.cwd(), "content", file), "utf8"))
    .content;
}

/** Drops comments and the [placeholders] Ian still has to fill in. */
function clean(markdown: string) {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[[^\]]+\](?!\()/g, "")
    .trim();
}

function projectNotes({
  project,
  sections,
  privateNotes,
  shareable,
}: (typeof projectEntries)[number]) {
  const facts = [
    ["Id", project.slug],
    ["Where", project.org],
    ["Ian's role", clean(project.role)],
    ["When", clean(project.years)],
    ["In a line", clean(project.oneLine)],
    [
      "Steps used",
      steps
        .filter(({ id }) => project.steps.includes(id))
        .map(({ name }) => name)
        .join(", "),
    ],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  const story = [...sections, { heading: "Extra notes", markdown: privateNotes }]
    .map(({ heading, markdown }) => ({ heading, text: clean(markdown) }))
    .filter(({ text }) => text)
    .map(({ heading, text }) => `### ${heading}\n${text}`);

  return [
    `## ${project.title}`,
    facts.join("\n"),
    ...(shareable ? story : []),
    !shareable
      ? "The rest is Ian's to share."
      : story.length === 0
        ? "Only this outline exists so far, and the full story is on its way. Use this project only when the visitor asks about it by name."
        : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const instructions = [
  clean(read("artificial-ian/system-prompt.md")),
  "# What you know",
  "# About Ian (id: about)",
  clean(read("ian.md")),
  "## Toolkit",
  toolkit.map(({ title, tools }) => `- ${title}: ${tools.join(", ")}`).join("\n"),
  `## Industries\n${industries.join(", ")}`,
  "# Projects",
  ...projectEntries.map(projectNotes),
].join("\n\n");
