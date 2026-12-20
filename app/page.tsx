import { Doors } from "@/components/Doors";
import { InFlight } from "@/components/InFlight";
import { WelcomeFilm } from "@/components/WelcomeFilm";

const container = "mx-auto w-full max-w-page px-gutter py-3xl";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <WelcomeFilm />
      <div className="border-t border-night-3 bg-night-deep">
        <section
          id="explore"
          aria-labelledby="in-flight-title"
          className={container}
        >
          <h2 id="in-flight-title" className="pb-xl">
            In flight
          </h2>
          <InFlight />
        </section>
        <section aria-labelledby="doors-title" className={container}>
          <h2 id="doors-title" className="pb-xl">
            Keep exploring
          </h2>
          <Doors />
        </section>
      </div>
    </main>
  );
}
