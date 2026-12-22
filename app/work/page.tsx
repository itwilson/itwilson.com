import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Ian Wilson, the work",
  description:
    "Six of Ian Wilson’s projects at Thrivent, EnContext, dscout and Fjord, from a first question to a working product or pilot. One is still in discovery.",
};

export default function Work() {
  return (
    <main id="main" className="flex-1">
      <div className="mx-auto w-full max-w-page px-gutter">
        <section className="grid items-end gap-x-columns gap-y-xl pt-3xl pb-xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="max-w-[12ch] leading-[0.95]">
            The work, start to finish
          </h1>
          <p className="max-w-[36ch] text-lead leading-[1.45] text-night-muted">
            Six projects, from a first question to a working product or pilot,
            and one still in discovery. Ask Artificial Ian about any of them.
          </p>
        </section>
        <ProjectGrid projects={projects} />
      </div>
      <CallToAction title="Got something worth building?" />
    </main>
  );
}
