import { CheckIcon, XIcon } from "@phosphor-icons/react";
import type { Ref } from "react";
import type { Answer } from "../types";

interface AnswerButtonProps {
  answer: Answer;
  firstChoiceRef?: Ref<HTMLButtonElement>;
  isReaderTurn: boolean;
  onAnswer: (answer: Answer) => void;
}

/** Renders one answer choice with its turn-specific hint and visual treatment. */
export function AnswerButton({
  answer,
  firstChoiceRef,
  isReaderTurn,
  onAnswer,
}: AnswerButtonProps) {
  const isYes = answer === "yes";
  const label = isYes ? "Yes" : "No";
  const hint = isReaderTurn
    ? isYes
      ? "That’s me"
      : "Not really"
    : isYes
      ? "I think so"
      : "Probably not";
  const buttonStyle = isYes
    ? "hover:border-yes-hover-border hover:bg-yes-hover-surface"
    : "hover:border-no-hover-border hover:bg-no-hover-surface";
  const iconStyle = isYes
    ? "mb-1 bg-yes-icon-surface text-sm font-bold text-green max-[700px]:mb-1"
    : "bg-no-icon-surface text-no-icon max-[700px]:mb-1";

  /** Sends the selected answer to the game state. */
  function handleClick() {
    onAnswer(answer);
  }

  return (
    <button
      ref={firstChoiceRef}
      className={`flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-control-border bg-white/80 px-2.5 py-3 transition duration-150 hover:-translate-y-0.5 ${buttonStyle} max-[700px]:min-h-16 max-[700px]:p-2`}
      onClick={handleClick}
      type="button"
    >
      <span
        className={`grid size-6 place-items-center rounded-full max-[700px]:size-5 ${iconStyle}`}
        aria-hidden="true"
      >
        {isYes ? (
          <CheckIcon className="size-3.5" weight="bold" />
        ) : (
          <XIcon className="size-3.5" weight="bold" />
        )}
      </span>
      <span className="font-serif text-xl">{label}</span>
      <span className="mt-1 text-xs text-answer-helper max-[700px]:mt-0.5">
        {hint}
      </span>
    </button>
  );
}
