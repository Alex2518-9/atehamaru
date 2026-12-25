import type { Ref } from "react";
import type { Answer } from "../types";

interface RoundResultProps {
  guesserAnswer: Answer | null;
  guesserName: string;
  nextButtonRef?: Ref<HTMLButtonElement>;
  readerAnswer: Answer | null;
  readerName: string;
  onNext: () => void;
}

/** Reveals both answers and offers the action to continue to the next card. */
export function RoundResult({
  guesserAnswer,
  guesserName,
  nextButtonRef,
  readerAnswer,
  readerName,
  onNext,
}: RoundResultProps) {
  return (
    <>
      <div className="order-4 my-4 flex justify-between gap-2.5 border-y border-line py-3 max-[700px]:my-1 max-[700px]:px-0.5 max-[700px]:py-2">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-round-result-muted">{readerName}’s answer</span>
          <strong className={`text-sm capitalize ${readerAnswer === "yes" ? "text-green" : "text-round-result-negative"}`}>{readerAnswer}</strong>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-round-result-muted">{guesserName}’s guess</span>
          <strong className={`text-sm capitalize ${guesserAnswer === "yes" ? "text-green" : "text-round-result-negative"}`}>{guesserAnswer}</strong>
        </div>
      </div>
      <button
        ref={nextButtonRef}
        className="order-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-5 rounded-xl border-0 bg-green px-4 text-sm font-semibold text-white transition duration-150 hover:-translate-y-px hover:bg-green-dark"
        onClick={onNext}
        type="button"
      >
        Next card <span aria-hidden="true">→</span>
      </button>
    </>
  );
}
