"use client";

import Link from "next/link";
import { useState } from "react";
import { AskButton } from "@/components/artificial-ian/AskButton";
import { WithFills } from "@/components/Fill";
import { ProjectImage } from "@/components/ProjectImage";
import type { Project } from "@/lib/projects";

const cardLayout = {
  standard: "flex flex-col gap-sm",
  wide: "grid items-end gap-x-columns gap-y-md md:col-span-full md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
  mirrored:
    "grid items-end gap-x-columns gap-y-md md:col-span-full md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
};

/** Every project, with buttons that fade the ones from other organisations. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [org, setOrg] = useState<string | null>(null);
  const orgs = [...new Set(projects.map((project) => project.org))];
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <div
        role="group"
        aria-label="Show projects from"
        className="mb-xl flex flex-wrap gap-xs border-b-(length:--rule-bar) border-night-ink pb-xl"
      >
        {[null, ...orgs].map((option) => (
          <button
            key={option ?? "all"}
            type="button"
            aria-pressed={org === option}
            onClick={() => setOrg(option)}
            className="min-h-[44px] cursor-pointer border border-night-3 px-md text-sm leading-none font-medium transition-colors duration-short ease-out hover:border-night-muted hover:bg-night-2 active:bg-night-3 aria-pressed:border-night-accent aria-pressed:text-night-accent"
          >
            {option ?? "All"}
          </button>
        ))}
      </div>

      <ul className="grid gap-x-columns gap-y-xl pb-3xl md:grid-cols-2">
        {projects.map((project) => {
          const isFeatured = project.featured;
          // Every second featured card puts its text on the left.
          const isMirrored = isFeatured && featured.indexOf(project) % 2 === 1;
          const layout = isMirrored
            ? "mirrored"
            : isFeatured
              ? "wide"
              : "standard";
          const isDimmed = org !== null && project.org !== org;

          return (
            <li
              key={project.slug}
              className={`transition-opacity duration-long ease-out ${cardLayout[layout]} ${isDimmed ? "opacity-25" : ""}`}
            >
              <ProjectImage
                project={project}
                className={`${isFeatured ? "aspect-[16/9]" : "aspect-[16/10]"} ${isMirrored ? "md:order-2" : ""}`}
                sizes={`(max-width: 60rem) 100vw, ${isFeatured ? "58vw" : "50vw"}`}
              />
              <div className="flex flex-col gap-sm">
                <p className="font-outlier text-sm leading-[1.2] font-medium text-night-accent">
                  {project.org}
                </p>
                <h2 className={isFeatured ? "text-display-s" : "text-title"}>
                  {project.title}
                </h2>
                <p className="max-w-[52ch] leading-[1.5] text-night-muted">
                  <WithFills text={project.oneLine} />
                </p>
                <div className="flex flex-wrap items-center gap-x-lg gap-y-xs">
                  <AskButton
                    question={`Tell me about ${project.title}`}
                    about={project.title}
                  />
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Read the story of ${project.title}`}
                    className="inline-flex min-h-[44px] items-center text-sm underline hover:text-night-accent active:translate-y-[1px]"
                  >
                    Read the story
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
