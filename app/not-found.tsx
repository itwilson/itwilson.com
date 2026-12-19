import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found, Ian Wilson",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col items-center justify-center gap-xl px-gutter py-3xl text-center"
    >
      <div aria-hidden="true" className="size-2xl bg-night-accent" />
      <h1>Lost at 00.</h1>
      <Link href="/" className="btn btn--primary">
        Back to the start
      </Link>
    </main>
  );
}
