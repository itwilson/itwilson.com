"use client";

import Link from "next/link";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import { OpenChatLink } from "@/components/artificial-ian/OpenChatLink";
import { ContactStage, type StageLevel } from "@/components/ContactStage";
import {
  emptyFields,
  getErrors,
  limits,
  stages,
  type ContactErrors,
  type ContactFields,
  type ContactPath,
} from "@/lib/contact";

const paths: { id: ContactPath; title: string; hint: string }[] = [
  { id: "idea", title: "An idea", hint: "Something you want to build" },
  { id: "hire", title: "A role", hint: "A team you’re hiring for" },
  { id: "other", title: "Something else", hint: "A question, or just hello" },
];

const bodyLabels: Record<ContactPath, string> = {
  idea: "What’s the idea?",
  hire: "Tell me about the team and the work",
  other: "Your message",
};

type Status = "writing" | "sending" | "failed" | "sent";

function getLevel(
  path: ContactPath | null,
  fields: ContactFields,
  status: Status,
): StageLevel {
  if (status === "sent") return 4;
  if (!path) return 0;
  const errors = getErrors(path, fields);
  if (errors.name || errors.email) return 1;
  return errors.body ? 2 : 3;
}

/** The contact page: an intro with the stage, beside the form that drives it. */
export function Contact({ intro }: { intro: ReactNode }) {
  const [path, setPath] = useState<ContactPath | null>(null);
  const [fields, setFields] = useState(emptyFields);
  const [hasTried, setHasTried] = useState(false);
  const [status, setStatus] = useState<Status>("writing");
  const websiteRef = useRef<HTMLInputElement>(null);

  const errors: ContactErrors =
    path && hasTried ? getErrors(path, fields) : {};

  /** Connects an input to its field and error message. */
  function bind(name: keyof ContactFields) {
    const error = name in errors;
    return {
      id: `contact-${name}`,
      name,
      value: fields[name],
      onChange: (event: { target: { value: string } }) =>
        setFields((current) => ({ ...current, [name]: event.target.value })),
      "aria-invalid": error,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
    };
  }

  async function send(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!path || status === "sending") return;

    const found = getErrors(path, fields);
    const firstError = (["name", "email", "body"] as const).find(
      (name) => found[name],
    );
    if (firstError) {
      setHasTried(true);
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          path,
          website: websiteRef.current?.value,
        }),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setPath(null);
    setFields(emptyFields);
    setHasTried(false);
    setStatus("writing");
  }

  return (
    <>
      <div>
        {intro}
        <ContactStage level={getLevel(path, fields, status)} />
      </div>

      <div className="border-2 border-night-3 bg-night-deep p-lg shadow-[8px_8px_0_var(--night-accent)] sm:p-xl">
        {status === "sent" ? (
          <div>
            {/* Focus moves here, because the form that had it is gone. */}
            <h2
              tabIndex={-1}
              ref={(heading) => heading?.focus()}
              className="pb-md outline-none"
            >
              Thanks, {fields.name.trim().split(/\s+/)[0]}.
            </h2>
            <p className="max-w-[40ch] text-night-muted">
              Your note is on its way. I usually reply within a day.
            </p>
            <div className="flex flex-wrap gap-sm pt-xl">
              <Link href="/" className="btn btn--primary">
                Back to the start
              </Link>
              <button type="button" onClick={reset} className="btn btn--ghost">
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <h2 className="pb-lg text-xl">What brings you here?</h2>
            <fieldset className="mb-xl grid gap-sm sm:grid-cols-3">
              <legend className="pb-sm text-sm leading-[1.2] font-medium text-night-muted">
                Pick one to start
              </legend>
              {paths.map(({ id, title, hint }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={path === id}
                  onClick={() => setPath(id)}
                  className="group flex min-h-[72px] cursor-pointer flex-col gap-2xs border-2 border-night-3 px-md py-sm text-left transition-colors duration-short ease-out hover:border-night-muted hover:bg-night-2 active:bg-night-3 aria-pressed:border-night-accent aria-pressed:bg-night"
                >
                  <b className="font-display leading-[1.1] font-bold tracking-[0.02em] whitespace-nowrap uppercase group-aria-pressed:text-night-accent">
                    {title}
                  </b>
                  <span className="text-sm text-night-muted">{hint}</span>
                </button>
              ))}
            </fieldset>

            {path && (
              <>
                <div className="grid gap-x-md gap-y-lg sm:grid-cols-2">
                  <Field name="name" label="Your name" error={errors.name}>
                    <Input {...bind("name")} autoComplete="name" required />
                  </Field>
                  <Field name="email" label="Your email" error={errors.email}>
                    <Input
                      {...bind("email")}
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </Field>
                  {path === "hire" && (
                    <>
                      <Field name="company" label="Company">
                        <Input
                          {...bind("company")}
                          autoComplete="organization"
                        />
                      </Field>
                      <Field name="role" label="Role" note="A link is fine">
                        <Input {...bind("role")} />
                      </Field>
                    </>
                  )}
                  <Field
                    name="body"
                    label={bodyLabels[path]}
                    error={errors.body}
                    isWide
                  >
                    <textarea
                      {...bind("body")}
                      maxLength={limits.body}
                      required
                      placeholder={
                        path === "idea"
                          ? "Who it’s for, and what it would change for them"
                          : undefined
                      }
                      className={`${control} min-h-[140px] resize-y`}
                    />
                  </Field>
                  {path === "idea" && (
                    <Field
                      name="step"
                      label="Where is it now?"
                      note="Optional"
                      isWide
                    >
                      <Select {...bind("step")}>
                        <option value="">Not sure yet</option>
                        {stages.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  )}
                </div>

                {/* A trap for bots. People and screen readers never reach it. */}
                <div hidden>
                  <input
                    ref={websiteRef}
                    name="website"
                    aria-label="Leave this empty"
                    autoComplete="off"
                    tabIndex={-1}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-md pt-xl">
                  <div className="max-w-[34ch] flex-1 basis-[20ch] text-sm text-night-muted">
                    <p role="status" className="text-night-error">
                      {status === "failed" &&
                        "That didn’t send. Your note is still here, so please try again."}
                    </p>
                    {status !== "failed" && (
                      <p>
                        Not ready to write?{" "}
                        <OpenChatLink>Ask Artificial Ian</OpenChatLink> about my
                        work first.
                      </p>
                    )}
                  </div>
                  <button type="submit" className="btn btn--primary">
                    {status === "sending" ? "Sending" : "Send it"}
                  </button>
                </div>
              </>
            )}
          </form>
        )}
      </div>
    </>
  );
}

const control =
  "min-h-[48px] w-full border-2 border-night-3 bg-night p-sm leading-[1.4] caret-night-accent transition-colors duration-short ease-out placeholder:text-night-muted hover:border-night-muted focus-visible:border-night-accent focus-visible:outline-offset-0 aria-invalid:border-night-error";

function Input(
  props: ComponentProps<"input"> & { name: keyof ContactFields },
) {
  return (
    <input
      type="text"
      maxLength={limits[props.name]}
      className={control}
      {...props}
    />
  );
}

function Select(props: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={`${control} appearance-none pr-2xl`} {...props} />
      <svg
        aria-hidden="true"
        viewBox="0 0 12 6"
        className="pointer-events-none absolute top-[calc(50%-3px)] right-[14px] w-[12px] fill-night-ink"
      >
        <path d="M0 0H12L6 6Z" />
      </svg>
    </div>
  );
}

function Field({
  name,
  label,
  note,
  error,
  isWide,
  children,
}: {
  name: keyof ContactFields;
  label: string;
  note?: string;
  error?: string;
  isWide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-xs ${isWide ? "sm:col-span-full" : ""}`}
    >
      <label
        htmlFor={`contact-${name}`}
        className="text-sm leading-[1.2] font-medium"
      >
        {label}
        {note && <small className="pl-xs text-sm text-night-muted">{note}</small>}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="text-sm text-night-error">
          {error}
        </p>
      )}
    </div>
  );
}
