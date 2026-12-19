// Shared by the form and its route, so both apply the same rules.

export type ContactPath = "idea" | "hire" | "other";

export const stages = [
  { value: "01", label: "01 Discover: still understanding the need" },
  { value: "02", label: "02 Define: I know the problem" },
  { value: "03", label: "03 Ideate: I have a few directions" },
  { value: "04", label: "04 Validate: I have a prototype" },
  { value: "05", label: "05 Design and architect: it’s being shaped" },
  { value: "06", label: "06 Build: it’s being built" },
  { value: "07", label: "07 Ship: it’s live" },
  { value: "08", label: "08 Measure and iterate: it’s live and growing" },
];

export const limits = {
  name: 100,
  email: 254,
  body: 5000,
  step: 2,
  company: 200,
  role: 500,
};

type Field = keyof typeof limits;
export type ContactFields = Record<Field, string>;
export type ContactErrors = Partial<Record<"name" | "email" | "body", string>>;

export const emptyFields: ContactFields = {
  name: "",
  email: "",
  body: "",
  step: "",
  company: "",
  role: "",
};

const bodyErrors: Record<ContactPath, string> = {
  idea: "A sentence or two about the idea is plenty.",
  hire: "A sentence or two about the team is plenty.",
  other: "Add a short message.",
};

export function getErrors(
  path: ContactPath,
  { name, email, body }: ContactFields,
): ContactErrors {
  const errors: ContactErrors = {};
  if (!name.trim()) {
    errors.name = "Add your name, so I know who I’m writing back to.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Add an email I can reply to.";
  }
  if (body.trim().length < 10) errors.body = bodyErrors[path];
  return errors;
}

/** Reads an untrusted request body. Returns null if it isn't a valid message. */
export function parseMessage(input: unknown) {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;

  const path = data.path;
  if (path !== "idea" && path !== "hire" && path !== "other") return null;

  const fields = { ...emptyFields };
  for (const key of Object.keys(limits) as Field[]) {
    const value = data[key] ?? "";
    if (typeof value !== "string" || value.length > limits[key]) return null;
    fields[key] = value.trim();
  }

  if (Object.keys(getErrors(path, fields)).length > 0) return null;
  return { path, fields } as { path: ContactPath; fields: ContactFields };
}
