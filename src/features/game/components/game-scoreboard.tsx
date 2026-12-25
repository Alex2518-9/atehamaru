import type { GamePhase } from "../types";

interface GameScoreboardProps {
  activePlayerIndex: number;
  deckSize: number;
  phase: GamePhase;
  players: string[];
  readerIndex: number;
  round: number;
  scores: number[];
  onPlayerNameChange: (index: number, name: string) => void;
}

/** Shows player names, scores, roles, round number, and deck progress. */
export function GameScoreboard({
  activePlayerIndex,
  deckSize,
  phase,
  players,
  readerIndex,
  round,
  scores,
  onPlayerNameChange,
}: GameScoreboardProps) {
  const progress = Math.round((round / deckSize) * 100);

  return (
    <>
      <section
        className="grid grid-cols-[1fr_1fr_auto] items-stretch gap-2 rounded-2xl border border-line bg-white/80 p-2 shadow-sm max-[700px]:gap-1 max-[700px]:rounded-2xl max-[700px]:p-1.5"
        aria-label="Scoreboard"
      >
        {players.map((player, index) => (
          <div
            className={`min-w-0 rounded-xl border border-transparent px-3.5 pt-2.5 pb-2 transition-colors max-[700px]:rounded-lg max-[700px]:px-1.5 max-[700px]:py-2 ${activePlayerIndex === index && phase !== "finished" ? "border-scoreboard-active-border bg-scoreboard-active-surface" : ""}`}
            key={index}
          >
            <label
              className="flex items-center gap-2 text-xs font-bold tracking-widest text-scoreboard-role max-[700px]:gap-1.5 max-[700px]:tracking-wider"
              htmlFor={`player-${index}`}
            >
              <span className={`size-2 rounded-full ${index === 0 ? "bg-reader-marker" : "bg-guesser-marker"}`} />
              <span>{index === readerIndex ? "READER" : "GUESSER"}</span>
            </label>
            <input
              id={`player-${index}`}
              aria-label={`Player ${index + 1} name`}
              className="mt-1 block w-full max-w-52 overflow-hidden border-0 bg-transparent p-0 text-base font-semibold text-ink text-ellipsis max-[700px]:mt-1 focus-visible:outline-offset-1"
              maxLength={18}
              onChange={(event) => onPlayerNameChange(index, event.target.value)}
              value={player}
            />
            <span className="float-right -mt-5 font-serif text-2xl text-green max-[700px]:-mt-4">
              {scores[index]}<small className="ml-1 font-sans text-xs text-score-meta max-[700px]:ml-0.5">pts</small>
            </span>
          </div>
        ))}
        <div className="flex min-w-24 flex-col items-end justify-center border-l border-line px-4 py-2 max-[700px]:min-w-16 max-[700px]:px-1.5 max-[700px]:py-1.5">
          <span className="text-xs font-bold tracking-widest text-round-label">ROUND</span>
          <strong className="mt-1 font-serif text-xl font-normal max-[700px]:text-base">
            {Math.min(round + 1, deckSize)}
            <small className="font-sans text-xs text-score-meta"> / {deckSize}</small>
          </strong>
        </div>
      </section>

      <div
        className="my-2.5 mb-6 h-1 overflow-hidden rounded-full bg-progress-track max-[700px]:my-1.5 max-[700px]:mb-3"
        role="progressbar"
        aria-label="Game progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-valuetext={`${progress}% complete`}
      >
        <div className="h-full rounded-full bg-progress-fill transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>
    </>
  );
}
