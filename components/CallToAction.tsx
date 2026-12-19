import Link from "next/link";

/** Closes a page with a question and a way to the contact form. */
export function CallToAction({ title }: { title: string }) {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto flex w-full max-w-page flex-wrap items-end justify-between gap-lg border-t border-night-3 px-gutter py-3xl print:hidden"
    >
      <h2 id="cta-title" className="max-w-[16ch]">
        {title}
      </h2>
      <Link href="/contact" className="btn btn--primary">
        Say hello
      </Link>
    </section>
  );
}
