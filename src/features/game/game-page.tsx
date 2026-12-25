"use client";

import { useEffect, useRef } from "react";
import { AnswerActions } from "./components/answer-actions";
import { GameFinished } from "./components/game-finished";
import { GameFooter } from "./components/game-footer";
import { GameHeader } from "./components/game-header";
import { GameInstructions } from "./components/game-instructions";
import { GameIntro } from "./components/game-intro";
import { GameScoreboard } from "./components/game-scoreboard";
import { PromptCard } from "./components/prompt-card";
import { RoundResult } from "./components/round-result";
import { TurnPrompt } from "./components/turn-prompt";
import { useGame } from "./use-game";

/** Composes the game screen and connects its components to session state. */
export default function GamePage() {
  const game = useGame();
  const firstChoiceRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const playAgainRef = useRef<HTMLButtonElement>(null);
  const previousPhaseRef = useRef(game.phase);
  const readerName = game.players[game.readerIndex] || `PLAYER ${game.readerIndex + 1}`;
  const guesserName = game.players[game.guesserIndex] || `PLAYER ${game.guesserIndex + 1}`;
  const announcement =
    game.phase === "reader"
      ? `Round ${game.round + 1} of ${game.deckSize}. Reader's turn. Choose yes or no.`
      : game.phase === "guesser"
        ? `Round ${game.round + 1} of ${game.deckSize}. Guesser's turn. Choose yes or no.`
        : game.phase === "result"
          ? `Round ${game.round + 1} complete. The reader answered ${game.readerAnswer ?? "unknown"}; the guesser guessed ${game.guesserAnswer ?? "unknown"}. ${game.isCorrect ? "A point is awarded." : "No point is awarded."}`
          : `Game complete. ${game.winner}`;

  /** Restores keyboard focus when a phase change replaces the active control. */
  useEffect(function restoreKeyboardFocus() {
    if (game.phase === "result") {
      nextButtonRef.current?.focus();
    } else if (game.phase === "finished") {
      playAgainRef.current?.focus();
    } else if (
      game.phase === "reader" &&
      (game.round > 0 || previousPhaseRef.current === "finished")
    ) {
      firstChoiceRef.current?.focus();
    }

    previousPhaseRef.current = game.phase;
  }, [game.phase, game.round]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-10 min-[1000px]:px-14 max-[700px]:max-w-lg max-[700px]:px-3.5">
      <GameHeader cardCount={game.deckSize} onNewGame={game.newGame} />
      <p aria-atomic="true" className="sr-only" role="status">
        {announcement}
      </p>
      <GameIntro />
      <GameScoreboard
        activePlayerIndex={game.activePlayerIndex}
        deckSize={game.deckSize}
        phase={game.phase}
        players={game.players}
        readerIndex={game.readerIndex}
        round={game.round}
        scores={game.scores}
        onPlayerNameChange={game.updatePlayerName}
      />

      {game.phase === "finished" ? (
        <GameFinished
          cardCount={game.deckSize}
          playAgainRef={playAgainRef}
          winner={game.winner}
          onNewGame={game.newGame}
        />
      ) : (
        <section className="mx-auto grid w-full max-w-4xl flex-1 grid-cols-[minmax(0,1.04fr)_minmax(270px,0.96fr)] items-center gap-14 max-[700px]:flex max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-2">
          <PromptCard
            card={game.card}
            isJapanese={game.isJapanese}
            round={game.round}
            onToggleLanguage={game.toggleLanguage}
          />
          <div className="pt-5 max-[700px]:contents">
            <TurnPrompt
              guesserName={guesserName}
              guesserAnswer={game.guesserAnswer}
              isCorrect={game.isCorrect}
              phase={game.phase}
              readerAnswer={game.readerAnswer}
              readerName={readerName}
            />
            {game.phase === "result" ? (
              <RoundResult
                guesserAnswer={game.guesserAnswer}
                guesserName={guesserName}
                nextButtonRef={nextButtonRef}
                readerAnswer={game.readerAnswer}
                readerName={readerName}
                onNext={game.nextRound}
              />
            ) : (
              <AnswerActions
                firstChoiceRef={firstChoiceRef}
                isReaderTurn={game.phase === "reader"}
                onAnswer={game.chooseAnswer}
              />
            )}
            <GameInstructions />
          </div>
        </section>
      )}

      <GameFooter />
    </main>
  );
}
