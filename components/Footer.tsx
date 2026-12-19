const links = {
  linkedin: "https://www.linkedin.com/in/ian-thomas-wilson/",
  github: "https://github.com/itwilson",
};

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
    <footer className="border-t border-night-3 bg-night-deep px-gutter py-xl text-sm text-night-muted">
      <p>
        © 2026 Ian Wilson, Kansas City.{" "}
        <FooterLink href={links.linkedin}>LinkedIn</FooterLink> and{" "}
        <FooterLink href={links.github}>GitHub</FooterLink>.
      </p>
    </footer>
  );
}
