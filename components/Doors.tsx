import Link from "next/link";

const doors = [
  { href: "/work", title: "The work", line: "Six projects, start to finish." },
  { href: "/resume", title: "Resume", line: "Where I learned each step." },
  {
    href: "/contact",
    title: "Contact",
    line: "Got an idea, or a team? Say hello.",
  },
];

/** Large links to the rest of the site. */
export function Doors() {
  return (
    <ul className="grid border-t-(length:--rule-bar) border-night-ink sm:grid-cols-3">
      {doors.map(({ href, title, line }) => (
        <li
          key={href}
          className="border-night-3 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l"
        >
          <Link
            href={href}
            className="group flex h-full flex-col gap-sm px-lg py-md transition-colors duration-short ease-out hover:bg-night focus-visible:-outline-offset-4 active:bg-night-2 sm:min-h-[200px] sm:py-lg"
          >
            <span className="font-display text-display-s leading-none font-bold tracking-display uppercase transition-colors duration-short ease-out group-hover:text-night-accent">
              {title}
            </span>
            <span className="mt-2xs text-night-muted sm:mt-auto">{line}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
