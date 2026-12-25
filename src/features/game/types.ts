export type Answer = "yes" | "no";

export type GamePhase = "reader" | "guesser" | "result" | "finished";

export type ActiveTurn = Exclude<GamePhase, "finished">;
