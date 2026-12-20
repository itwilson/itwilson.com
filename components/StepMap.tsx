"use client";

import { useState } from "react";
import { AskButton } from "@/components/artificial-ian/AskButton";
import { WithFills } from "@/components/Fill";
import { StepSquares, stepColumns } from "@/components/StepSquares";
import type { Role } from "@/content/resume";
import { steps, type StepId } from "@/content/steps";

const rowColumns =
  "grid items-center gap-x-columns gap-y-md md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]";

function roleLabel({ org, title, years, steps: used }: Role) {
  const names = steps.filter(({ id }) => used.includes(id)).map((s) => s.name);
  return `${org}, ${title}, ${years.replace(/[[\]]/g, "")}. Steps: ${names.join(", ")}`;
}

/** Roles down, steps across. Picking a step dims the roles that didn't use it. */
export function StepMap({ roles }: { roles: Role[] }) {
  const [step, setStep] = useState<StepId | null>(null);
  const [openRole, setOpenRole] = useState<string | null>(roles[0]?.id ?? null);

  return (
    <div className="border-t-(length:--rule-bar) border-night-ink">
      <div
        className={`${rowColumns} sticky top-0 z-(--z-raised) border-b border-night-3 bg-night py-md shadow-[0_6px_12px_-8px_var(--night-deep)] print:static print:shadow-none`}
      >
        <span className="hidden text-sm font-medium text-night-muted md:block">
          Role
        </span>
        <div
          role="group"
          aria-label="Filter roles by step"
          className={stepColumns}
        >
          {steps.map(({ id, name, short }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={step === id}
              aria-label={`Show roles that used step ${i + 1}, ${name}`}
              onClick={() => setStep(step === id ? null : id)}
              className="group flex min-h-[52px] cursor-pointer flex-col items-center gap-2xs py-xs font-outlier font-medium text-night-muted transition-colors duration-short ease-out hover:bg-night-2 hover:text-night-ink focus-visible:-outline-offset-2 active:bg-night-3 aria-pressed:bg-night-2 aria-pressed:text-night-ink"
            >
              <span className="text-sm leading-none text-night-muted tabular-nums group-aria-pressed:text-night-accent">
                0{i + 1}
              </span>
              <span className="hidden text-center text-xs leading-[1.15] sm:block">
                {short}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ul>
        {roles.map((role, i) => {
          const isOpen = openRole === role.id;
          const isDimmed = step !== null && !role.steps.includes(step);
          const detailsId = `role-${role.id}`;

          return (
            <li
              key={role.id}
              className={`break-inside-avoid border-b border-night-3 transition-opacity duration-long ease-out print:opacity-100 ${isDimmed ? "opacity-30" : ""}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                aria-label={roleLabel(role)}
                onClick={() => setOpenRole(isOpen ? null : role.id)}
                className={`${rowColumns} w-full cursor-pointer py-md text-left transition-colors duration-short ease-out hover:bg-night-2/60 focus-visible:-outline-offset-2 active:bg-night-2`}
              >
                <span className="flex flex-col gap-2xs">
                  <span className="font-outlier text-sm leading-[1.2] font-medium text-night-muted tabular-nums">
                    <WithFills text={role.years} />
                  </span>
                  <span className="font-display text-title leading-[1.05] font-bold tracking-display uppercase">
                    {role.org}
                    <span
                      aria-hidden="true"
                      className="ml-xs text-sm text-night-muted print:hidden"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                  <span className="text-sm text-night-muted">{role.title}</span>
                </span>
                <StepSquares
                  used={role.steps}
                  highlight={step}
                  delay={i * 0.08}
                />
              </button>

              {/* Closed roles stay in the page so that a printed resume shows them all. */}
              <div
                id={detailsId}
                className={`${rowColumns} pb-lg print:grid ${isOpen ? "" : "hidden"}`}
              >
                <div className="flex flex-col gap-md md:col-start-2">
                  <ul className="flex max-w-[64ch] list-disc flex-col gap-xs pl-[1.1em] text-night-muted marker:text-night-accent">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>
                        <WithFills text={bullet} />
                      </li>
                    ))}
                  </ul>
                  <AskButton
                    question={`Tell me about Ian’s time at ${role.org} as ${role.title}`}
                  >
                    Ask Artificial Ian about this role
                  </AskButton>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
