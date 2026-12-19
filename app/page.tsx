import { Fill } from "@/components/Fill";
import { WelcomeFilm } from "@/components/WelcomeFilm";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <WelcomeFilm />
      <section
        id="explore"
        className="mx-auto w-full max-w-page px-gutter py-3xl"
      >
        <Fill>In flight, and where to explore next</Fill>
      </section>
    </main>
  );
}
