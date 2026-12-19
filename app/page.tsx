// Stand-in that proves the tokens and fonts work. The welcome film replaces it.
export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto flex w-full max-w-page flex-1 flex-col justify-center gap-lg px-gutter py-3xl"
    >
      <h1>
        Ideas change the world.
        <br />I make them real.
      </h1>
      <p className="text-lead text-night-muted">
        From full stack to{" "}
        <strong className="font-medium text-night-accent">full process.</strong>
      </p>
    </main>
  );
}
