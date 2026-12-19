import { Fill } from "@/components/Fill";

export function Footer() {
  return (
    <footer className="border-t border-night-3 bg-night-deep px-gutter py-xl text-sm text-night-muted">
      <p>
        © 2026 Ian Wilson, Kansas City. <Fill>LinkedIn link</Fill> and{" "}
        {/* The vertical padding makes a 44px target without changing the line height. */}
        <a
          href="https://github.com/itwilson"
          className="py-md text-night-ink underline hover:text-night-accent active:text-night-muted"
        >
          GitHub
        </a>
        .
      </p>
    </footer>
  );
}
