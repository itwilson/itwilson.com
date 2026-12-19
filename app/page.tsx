// Stand-in that proves the tokens and fonts work. The welcome film replaces it.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-page flex-col justify-center gap-lg px-gutter">
      <h1>
        Ideas change the world.
        <br />I make them real.
      </h1>
      <p className="text-lead text-night-muted">
        From full stack to{" "}
        <strong className="font-[500] text-night-accent">full process.</strong>
      </p>
    </main>
  );
}
