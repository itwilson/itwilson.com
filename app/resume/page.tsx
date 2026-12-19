import type { Metadata } from "next";
import { Fill } from "@/components/Fill";

export const metadata: Metadata = {
  title: "Ian Wilson, resume",
  description:
    "Ian Wilson designs experiences and services, shapes products and builds them. His resume, mapped to the eight steps of his process.",
};

export default function Resume() {
  return (
    <main id="main" className="mx-auto w-full max-w-page flex-1 px-gutter">
      <section className="pt-3xl pb-2xl">
        <h1 className="leading-[0.95]">Ian Wilson</h1>
        <p className="max-w-[38ch] pt-lg text-lead leading-[1.45] text-night-muted">
          UX and service designer, product expert and engineer.
        </p>
      </section>
      <p className="pb-3xl">
        <Fill>Eight steps, one career</Fill>
      </p>
    </main>
  );
}
