import type { Metadata } from "next";
import Link from "next/link";
import { Fill } from "@/components/Fill";
import { StepMap } from "@/components/StepMap";
import { links } from "@/content/links";
import {
  education,
  industries,
  recognition,
  research,
  roles,
  toolkit,
  type Fact,
} from "@/content/resume";

export const metadata: Metadata = {
  title: "Ian Wilson, resume",
  description:
    "Ian Wilson designs experiences and services, shapes products and builds them. His resume, mapped to the eight steps of his process.",
};

const wrap = "mx-auto w-full max-w-page px-gutter";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-xs">
      {items.map((item) => (
        <li key={item} className="border border-night-3 px-sm py-2xs text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

function FactColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-md border-b-(length:--rule-bar) border-night-ink pb-md text-xl">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Facts({ facts }: { facts: Fact[] }) {
  return facts.map(({ years, name, detail }) => (
    <div key={name} className="flex break-inside-avoid flex-col gap-2xs pb-md">
      <span className="font-outlier text-sm leading-[1.2] font-medium text-night-muted tabular-nums">
        {years}
      </span>
      <strong className="font-medium">{name}</strong>
      <span className="text-sm leading-[1.5] text-night-muted">{detail}</span>
    </div>
  ));
}

export default function Resume() {
  return (
    <main id="main" className="flex-1">
      <section
        aria-labelledby="resume-title"
        className={`${wrap} grid items-end gap-x-columns gap-y-xl pt-3xl pb-2xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <div>
          <h1 id="resume-title" className="leading-[0.95]">
            Ian Wilson
          </h1>
          <p className="max-w-[38ch] pt-lg text-lead leading-[1.45] text-night-muted">
            UX and service designer, product expert and engineer.
          </p>
        </div>
        <div className="flex flex-col items-start gap-md">
          <div className="flex flex-wrap items-center gap-sm print:hidden">
            <Fill>Download PDF, once there is a file</Fill>
            <a href={links.linkedin} className="btn btn--ghost">
              LinkedIn
            </a>
          </div>
          <p className="text-sm text-night-muted">
            Kansas City. Open to the right conversation.
          </p>
        </div>
      </section>

      <section aria-labelledby="map-title" className={`${wrap} pb-3xl`}>
        <h2 id="map-title">Eight steps, one career</h2>
        <p className="max-w-[52ch] pt-sm pb-xl text-night-muted">
          Each role is a row, and each orange square is a step of my process
          that role made me practise.{" "}
          <span className="print:hidden">
            Pick a step to see where I learned it, or a role to read more.
          </span>
        </p>
        <StepMap roles={roles} />
      </section>

      <section
        aria-labelledby="toolkit-title"
        className={`${wrap} break-inside-avoid border-t border-night-3 py-3xl`}
      >
        <h2 id="toolkit-title">The toolkit, by step</h2>
        <div className="grid gap-lg pt-xl md:grid-cols-3">
          {toolkit.map(({ range, title, tools }) => (
            <div
              key={title}
              className="border-2 border-night-3 bg-night-deep p-lg"
            >
              <p className="font-outlier text-sm leading-[1.2] font-medium text-night-accent">
                {range}
              </p>
              <h3 className="pt-xs pb-md text-xl">{title}</h3>
              <Tags items={tools} />
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Education, research, recognition and industries"
        className={`${wrap} grid gap-x-columns gap-y-xl border-t border-night-3 py-3xl sm:grid-cols-2 md:grid-cols-4`}
      >
        <FactColumn title="Education">
          <Facts facts={education} />
        </FactColumn>
        <FactColumn title="Research">
          <Facts facts={research} />
        </FactColumn>
        <FactColumn title="Recognition">
          <ul className="flex list-disc flex-col gap-xs pl-[1.1em] text-sm text-night-muted">
            {recognition.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </FactColumn>
        <FactColumn title="Industries">
          <Tags items={industries} />
        </FactColumn>
      </section>

      <section
        aria-labelledby="talk-title"
        className={`${wrap} flex flex-wrap items-end justify-between gap-lg border-t border-night-3 py-3xl print:hidden`}
      >
        <h2 id="talk-title" className="max-w-[14ch]">
          Seen enough to talk?
        </h2>
        <Link href="/contact" className="btn btn--primary">
          Say hello
        </Link>
      </section>
    </main>
  );
}
