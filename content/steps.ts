/** Ian's eight-step process, in order. `short` is for tight spaces such as map columns. */
export const steps = [
  { id: "discover", name: "Discover", short: "Discover" },
  { id: "define", name: "Define", short: "Define" },
  { id: "ideate", name: "Ideate", short: "Ideate" },
  { id: "validate", name: "Validate", short: "Validate" },
  { id: "design-architect", name: "Design and Architect", short: "Design" },
  { id: "build", name: "Build", short: "Build" },
  { id: "ship", name: "Ship", short: "Ship" },
  { id: "measure-iterate", name: "Measure and Iterate", short: "Measure" },
] as const;

export type StepId = (typeof steps)[number]["id"];
