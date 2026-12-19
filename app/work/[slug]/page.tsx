import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/CallToAction";
import { Fill, WithFills } from "@/components/Fill";
import { ProjectImage } from "@/components/ProjectImage";
import { Prose } from "@/components/Prose";
import { StepSquares, stepColumns } from "@/components/StepSquares";
import { steps } from "@/content/steps";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const entry = getProject((await params).slug);
  if (!entry) return {};
  const { title, org, oneLine } = entry.project;

  return {
    title: `Ian Wilson, ${title}`,
    description: oneLine.includes("[")
      ? `${title}, one of Ian Wilson’s projects at ${org}.`
      : oneLine,
  };
}

const wrap = "mx-auto w-full max-w-page px-gutter";
const columns =
  "grid gap-x-columns gap-y-md md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]";

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const entry = getProject((await params).slug);
  if (!entry) notFound();
  const { project, sections } = entry;
  const used = steps.filter(({ id }) => project.steps.includes(id));

  return (
    <main id="main" className="flex-1">
      <section
        className={`${wrap} grid items-end gap-x-columns gap-y-xl pt-3xl pb-xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <div>
          <p className="pb-sm font-outlier text-sm leading-[1.2] font-medium text-night-accent">
            {project.org}
          </p>
          <h1 className="max-w-[14ch] leading-[0.95]">{project.title}</h1>
          <p className="max-w-[44ch] pt-lg text-lead leading-[1.45] text-night-muted">
            <WithFills text={project.oneLine} />
          </p>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-md gap-y-xs text-sm">
          <dt className="text-night-muted">Role</dt>
          <dd>
            <WithFills text={project.role} />
          </dd>
          <dt className="text-night-muted">When</dt>
          <dd>
            <WithFills text={project.years} />
          </dd>
        </dl>
      </section>

      <div className={`${wrap} pb-2xl`}>
        <ProjectImage
          project={project}
          className="aspect-[16/9]"
          sizes="(max-width: 1440px) 100vw, 1440px"
          preload
        />
      </div>

      <div className={`${wrap} pb-3xl`}>
        <section
          className={`${columns} items-center border-t-(length:--rule-bar) border-night-ink py-xl`}
        >
          <h2 className="text-title">The steps</h2>
          {used.length > 0 ? (
            <div>
              <p className="sr-only">
                {used.map(({ name }) => name).join(", ")}
              </p>
              <StepSquares used={project.steps} />
              <div
                aria-hidden="true"
                className={`${stepColumns} text-center font-outlier text-xs leading-[1.15] font-medium text-night-muted tabular-nums`}
              >
                {steps.map(({ id, short }, i) => (
                  <span key={id}>
                    0{i + 1} <span className="hidden sm:inline">{short}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p>
              <Fill>Which of the eight steps this project used</Fill>
            </p>
          )}
        </section>
        {sections.map(({ heading, markdown }) => (
          <section
            key={heading}
            className={`${columns} border-t border-night-3 py-xl`}
          >
            <h2 className="text-title">{heading}</h2>
            <Prose markdown={markdown} />
          </section>
        ))}
      </div>

      <CallToAction title="Got something worth building?" />
    </main>
  );
}
