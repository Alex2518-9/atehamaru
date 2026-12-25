/** Explains the reader, guesser, scoring, and role-switching rules. */
export function GameInstructions() {
  return (
    <div className="order-7 mt-6 flex items-start gap-2 border-t border-line pt-3.5 max-[700px]:mt-1 max-[700px]:gap-2 max-[700px]:pt-2.5">
      <span className="grid size-5 flex-none place-items-center rounded-full border border-instruction-icon-border font-serif text-xs italic text-instruction-icon" aria-hidden="true">i</span>
      <p className="m-0 text-xs leading-relaxed text-instruction-text max-[700px]:leading-normal">
        The reader answers first, then the other player guesses. Match their answer to earn a point.{" "}
        <strong className="font-semibold text-instruction-emphasis">Roles switch every round.</strong>
      </p>
    </div>
  );
}
