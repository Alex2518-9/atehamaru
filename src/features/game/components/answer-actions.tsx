import type { Ref } from "react";
import { AnswerButton } from "./answer-button";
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
      <AnswerButton
        answer="yes"
        firstChoiceRef={firstChoiceRef}
        isReaderTurn={isReaderTurn}
        onAnswer={onAnswer}
      />
      <AnswerButton
        answer="no"
        isReaderTurn={isReaderTurn}
        onAnswer={onAnswer}
      />
    </div>
  );
}
