import type { Ref } from "react";
import type { Answer } from "../types";

interface AnswerActionsProps {
  firstChoiceRef?: Ref<HTMLButtonElement>;
  isReaderTurn: boolean;
  onAnswer: (answer: Answer) => void;
}

/** Renders the Yes and No choices for the current player. */
export function AnswerActions({
  firstChoiceRef,
  isReaderTurn,
  onAnswer,
}: AnswerActionsProps) {
  return (
    <div className="order-4 mt-5 grid grid-cols-2 gap-2.5 max-[700px]:mt-0.5">
      <button
        ref={firstChoiceRef}
        className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-control-border bg-white/80 px-2.5 py-3 transition duration-150 hover:-translate-y-0.5 hover:border-yes-hover-border hover:bg-yes-hover-surface max-[700px]:min-h-16 max-[700px]:p-2"
        onClick={() => onAnswer("yes")}
        type="button"
      >
        <span className="mb-1 grid size-6 place-items-center rounded-full bg-yes-icon-surface text-sm font-bold text-green max-[700px]:mb-1 max-[700px]:size-5" aria-hidden="true">✓</span>
        <span className="font-serif text-xl">Yes</span>
        <span className="mt-1 text-xs text-answer-helper max-[700px]:mt-0.5">
          {isReaderTurn ? "That’s me" : "I think so"}
        </span>
      </button>
      <button
        className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-control-border bg-white/80 px-2.5 py-3 transition duration-150 hover:-translate-y-0.5 hover:border-no-hover-border hover:bg-no-hover-surface max-[700px]:min-h-16 max-[700px]:p-2"
        onClick={() => onAnswer("no")}
        type="button"
      >
        <span className="mb-1 grid size-6 place-items-center rounded-full bg-no-icon-surface text-lg text-no-icon max-[700px]:mb-1 max-[700px]:size-5" aria-hidden="true">×</span>
        <span className="font-serif text-xl">No</span>
        <span className="mt-1 text-xs text-answer-helper max-[700px]:mt-0.5">
          {isReaderTurn ? "Not really" : "Probably not"}
        </span>
      </button>
    </div>
  );
}
