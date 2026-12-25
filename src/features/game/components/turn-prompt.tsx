import type { ActiveTurn, Answer } from "../types";

interface TurnPromptProps {
  guesserName: string;
  guesserAnswer: Answer | null;
  isCorrect: boolean;
  phase: ActiveTurn;
  readerAnswer: Answer | null;
  readerName: string;
}

/** Shows the active player's instruction or the completed-round summary. */
export function TurnPrompt({
  guesserName,
  guesserAnswer,
  isCorrect,
  phase,
  readerAnswer,
  readerName,
}: TurnPromptProps) {
  const isReaderTurn = phase === "reader";
  const isGuesserTurn = phase === "guesser";
  const heading = isReaderTurn
    ? "Is this true for you?"
    : isGuesserTurn
      ? "What’s your guess?"
      : isCorrect
        ? "A perfect match!"
        : "Not quite this time.";
  const kicker = isReaderTurn
    ? `YOUR TURN, ${readerName}`
    : isGuesserTurn
      ? `YOUR TURN, ${guesserName}`
      : isCorrect
        ? "YOU KNOW THEM WELL"
        : "A LITTLE SURPRISE";
  const description = isReaderTurn
    ? "Choose honestly. Your answer stays secret until the guess."
    : isGuesserTurn
      ? `What do you think ${readerName || "the reader"} would say?`
      : `${readerName} said ${readerAnswer}. ${guesserName} guessed ${guesserAnswer}.${isCorrect ? ` ${guesserName} gets a point.` : ""}`;

  return (
    <div className="order-1 flex min-h-24 items-start gap-3 max-[700px]:mx-0.5 max-[700px]:mb-0.5 max-[700px]:min-h-12 max-[700px]:items-center max-[700px]:gap-2.5">
      <span
        className={`grid size-9 flex-none place-items-center rounded-full text-xl max-[700px]:size-8 ${isGuesserTurn ? "bg-guesser-turn-surface text-guesser-turn-icon" : "bg-reader-turn-surface text-reader-turn-icon"}`}
        aria-hidden="true"
      >
        {isReaderTurn ? "✍" : isGuesserTurn ? "◎" : isCorrect ? "✳" : "↗"}
      </span>
      <div>
        <span className="mb-1.5 mt-0.5 block text-xs font-bold tracking-widest text-turn-kicker max-[700px]:mt-0 max-[700px]:mb-1 max-[700px]:tracking-wider">{kicker}</span>
        <h2 className="m-0 font-serif text-xl font-normal tracking-tight max-[700px]:font-sans max-[700px]:text-lg max-[700px]:font-semibold max-[700px]:tracking-tight">
          {heading}
        </h2>
        <p className="mt-1.5 mb-0 text-sm leading-relaxed text-muted max-[700px]:mt-0.5 max-[700px]:text-xs max-[700px]:leading-normal">
          {description}
        </p>
      </div>
    </div>
  );
}
