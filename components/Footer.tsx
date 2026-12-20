import { links } from "@/content/links";

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    // The vertical padding makes a 44px target without changing the line height.
    <a
      href={href}
      className="py-md text-night-ink underline hover:text-night-accent active:text-night-muted"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    // On phones the extra space below keeps the links clear of Artificial Ian.
    <footer className="border-t border-night-3 bg-night-deep px-gutter pt-xl pb-[104px] text-sm text-night-muted sm:pb-xl print:hidden">
      <p>
        © 2026 Ian Wilson, Kansas City.{" "}
        <FooterLink href={links.linkedin}>LinkedIn</FooterLink> and{" "}
        <FooterLink href={links.github}>GitHub</FooterLink>.
      </p>
    </footer>
  );
}
