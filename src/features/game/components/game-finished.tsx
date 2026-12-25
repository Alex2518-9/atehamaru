import type { Ref } from "react";

interface GameFinishedProps {
  cardCount: number;
  playAgainRef?: Ref<HTMLButtonElement>;
  winner: string;
  onNewGame: () => void;
}

/** Displays the winner and lets the players start another game. */
export function GameFinished({
  cardCount,
  playAgainRef,
  winner,
  onNewGame,
}: GameFinishedProps) {
  return (
    <section className="flex min-h-96 flex-col items-center justify-center px-3 text-center max-[700px]:min-h-80 max-[700px]:py-5">
      <span className="mb-3.5 text-3xl text-orange" aria-hidden="true">✳</span>
      <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-green">
        <span className="size-1.5 rounded-full bg-orange" /> THAT’S A WRAP
      </span>
      <h2 className="mt-3 mb-2 font-serif text-4xl font-normal max-[700px]:text-3xl">{winner}</h2>
      <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted">
        You made it through all {cardCount} cards. The best part? Everything you learned along the way.
      </p>
      <button
        ref={playAgainRef}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-5 rounded-xl border-0 bg-green px-4 text-sm font-semibold text-white transition duration-150 hover:-translate-y-px hover:bg-green-dark"
        onClick={onNewGame}
        type="button"
      >
        Play again <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
