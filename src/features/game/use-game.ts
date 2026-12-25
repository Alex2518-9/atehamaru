import { useState } from "react";
import { chooseNextCardOrder, questionDeck, shuffleDeckOrder } from "./game-data";
import type { Answer, GamePhase } from "./types";

/** Manages the two-player session, including turns, answers, scoring, and deck progression. */
export function useGame() {
  const [players, setPlayers] = useState(["Alex", "Sam"]);
  const [scores, setScores] = useState([0, 0]);
  const [cardOrder, setCardOrder] = useState(() =>
    questionDeck.map((_, index) => index),
  );
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<GamePhase>("reader");
  const [readerAnswer, setReaderAnswer] = useState<Answer | null>(null);
  const [guesserAnswer, setGuesserAnswer] = useState<Answer | null>(null);
  const [isJapanese, setIsJapanese] = useState(false);

  const readerIndex = round % 2;
  const guesserIndex = 1 - readerIndex;
  const currentCard = questionDeck[cardOrder[round]];
  const isCorrect = readerAnswer !== null && readerAnswer === guesserAnswer;
  const activePlayerIndex = phase === "reader" ? readerIndex : guesserIndex;
  const winner =
    scores[0] === scores[1]
      ? "It’s a tie!"
      : `${players[scores[0] > scores[1] ? 0 : 1]} wins!`;

  /** Records an answer and moves the round to the next role or result. */
  function chooseAnswer(answer: Answer) {
    if (phase === "reader") {
      setReaderAnswer(answer);
      setPhase("guesser");
      return;
    }

    if (phase === "guesser") {
      setGuesserAnswer(answer);
      if (answer === readerAnswer) {
        setScores((current) =>
          current.map((score, index) =>
            index === guesserIndex ? score + 1 : score,
          ),
        );
      }
      setPhase("result");
    }
  }

  /** Advances to an unused card, resets the round, and switches player roles. */
  function nextRound() {
    const nextRoundNumber = round + 1;
    if (nextRoundNumber < questionDeck.length) {
      setCardOrder((current) =>
        chooseNextCardOrder(
          current,
          nextRoundNumber,
          currentCard.categoryId,
        ),
      );
    }

    setReaderAnswer(null);
    setGuesserAnswer(null);
    setIsJapanese(false);
    setRound(nextRoundNumber);
    setPhase(nextRoundNumber >= questionDeck.length ? "finished" : "reader");
  }

  /** Resets the session and starts a new game with a shuffled deck. */
  function newGame() {
    setCardOrder(shuffleDeckOrder());
    setScores([0, 0]);
    setRound(0);
    setReaderAnswer(null);
    setGuesserAnswer(null);
    setIsJapanese(false);
    setPhase("reader");
  }

  /** Updates one player's displayed name. */
  function updatePlayerName(index: number, name: string) {
    setPlayers((current) =>
      current.map((player, playerIndex) =>
        playerIndex === index ? name : player,
      ),
    );
  }

  /** Toggles the current card between English and Japanese. */
  function toggleLanguage() {
    setIsJapanese((current) => !current);
  }

  return {
    activePlayerIndex,
    card: currentCard,
    deckSize: questionDeck.length,
    guesserAnswer,
    guesserIndex,
    isCorrect,
    isJapanese,
    newGame,
    nextRound,
    phase,
    players,
    readerAnswer,
    readerIndex,
    round,
    scores,
    toggleLanguage,
    updatePlayerName,
    winner,
    chooseAnswer,
  };
}
