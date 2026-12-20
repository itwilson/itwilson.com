import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { steps, type StepId } from "@/content/steps";

// Project files can hold text in [square brackets] that Ian still has to supply.
// Optional fields below are undefined until it is.

export type Project = {
  slug: string;
  title: string;
  org: string;
  featured: boolean;
  role: string;
  years: string;
  oneLine: string;
  steps: StepId[];
  image?: { src: string; alt: string };
};

export type ProjectSection = { heading: string; markdown: string };

/** Written for Artificial Ian's knowledge base only, so pages must not show it. */
const PRIVATE_HEADING = "Notes for Artificial Ian";

const directory = path.join(process.cwd(), "content/projects");

function isFilled(value: string) {
  return !value.startsWith("[");
}

function readProject(file: string) {
  const { data, content } = matter(
    fs.readFileSync(path.join(directory, file), "utf8"),
  );

  for (const id of data.steps) {
    if (!steps.some((step) => step.id === id)) {
      throw new Error(`${file}: unknown step "${id}"`);
    }
  }

  const project: Project = {
    slug: data.slug,
    title: data.title,
    org: data.org,
    featured: data.featured,
    role: data.role,
    years: data.years,
    oneLine: data.oneLine,
    steps: data.steps,
    image: isFilled(data.image)
      ? { src: data.image, alt: data.imageAlt }
      : undefined,
  };

  const allSections: ProjectSection[] = content
    .replace(/<!--[\s\S]*?-->/g, "")
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const [heading, ...body] = section.split("\n");
      return { heading: heading.trim(), markdown: body.join("\n").trim() };
    });

  return {
    project,
    sections: allSections.filter(({ heading }) => heading !== PRIVATE_HEADING),
    privateNotes:
      allSections.find(({ heading }) => heading === PRIVATE_HEADING)?.markdown ?? "",
    shareable: data.shareable !== false,
    order: data.order as number,
  };
}

/** Everything on file, including private notes. Pages should use the exports below. */
export const projectEntries = fs
  .readdirSync(directory)
  .filter((file) => file.endsWith(".md"))
  .map(readProject)
  .sort((a, b) => a.order - b.order);

export const projects: Project[] = projectEntries.map(({ project }) => project);

export function getProject(slug: string) {
  const entry = projectEntries.find(({ project }) => project.slug === slug);
  return entry && { project: entry.project, sections: entry.sections };
}
