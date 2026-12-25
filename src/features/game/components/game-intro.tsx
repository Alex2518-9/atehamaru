/** Displays the game's title and short introduction. */
export function GameIntro() {
  return (
    <section className="px-0 pt-9 pb-6 text-center max-[700px]:py-4 max-[700px]:pb-4">
      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-green">
        <span className="size-1.5 rounded-full bg-orange" /> A GAME FOR TWO
      </div>
      <h1 className="mt-3 mb-2 font-sans text-4xl leading-tight font-semibold tracking-tight max-[700px]:mx-auto max-[700px]:mt-3 max-[700px]:max-w-sm max-[700px]:text-3xl max-[700px]:tracking-tight">
        How well do you <em className="font-medium text-green">really</em> know them?
      </h1>
      <p className="m-0 text-sm text-muted max-[700px]:mx-auto max-[700px]:max-w-xs max-[700px]:text-xs max-[700px]:leading-normal">
        Make a guess. Learn a little more. One honest answer at a time.
      </p>
    </section>
  );
}
