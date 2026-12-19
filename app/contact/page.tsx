import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Say hello to Ian Wilson",
  description:
    "Tell Ian Wilson about an idea you want to build or a team you are hiring for.",
};

export default function ContactPage() {
  return (
    <main
      id="main"
      className="mx-auto grid w-full max-w-page flex-1 content-start items-start gap-x-columns gap-y-2xl px-gutter pt-2xl pb-3xl md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <Contact
        intro={
          <>
            <h1 className="max-w-[11ch] leading-[0.98]">
              Every idea starts at 01.
            </h1>
            <p className="max-w-[34ch] pt-lg text-lead leading-[1.45] text-night-muted">
              Tell me what you’re working on, or who you’re looking for. Your
              note moves through the first steps as you write it.
            </p>
          </>
        }
      />
    </main>
  );
}
