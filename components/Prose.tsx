import { Children } from "react";
import Markdown from "react-markdown";
import { WithFills } from "@/components/Fill";

function withFills(children: React.ReactNode) {
  return Children.map(children, (child) =>
    typeof child === "string" ? <WithFills text={child} /> : child,
  );
}

/** Renders Markdown from the content files. */
export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="flex max-w-[64ch] flex-col gap-md text-night-muted">
      <Markdown
        components={{
          p: ({ children }) => <p>{withFills(children)}</p>,
          ul: ({ children }) => (
            <ul className="flex list-disc flex-col gap-xs pl-[1.5em] marker:text-night-accent">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="flex list-decimal flex-col gap-xs pl-[1.5em] marker:text-night-accent">
              {children}
            </ol>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-night-ink underline hover:text-night-accent active:text-night-muted"
            >
              {children}
            </a>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
