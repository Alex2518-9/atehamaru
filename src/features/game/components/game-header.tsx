import { UsersIcon } from "@phosphor-icons/react/dist/icons/Users";

interface GameHeaderProps {
  cardCount: number;
  onNewGame: () => void;
}

/** Displays the brand, deck size, and new-game action. */
export function GameHeader({ cardCount, onNewGame }: GameHeaderProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-line max-[700px]:h-14">
      <a
        className="inline-flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-ink no-underline"
        href="#"
        aria-label="The little things, home"
      >
        <span
          className="text-2xl flex h-full w-fit items-center text-orange"
          aria-hidden="true"
        >
          <UsersIcon size={28} />
        </span>

        <span>little things</span>
      </a>
      <div className="flex items-center gap-7 max-[700px]:gap-2.5">
        <span className="inline-flex items-center gap-2 text-xs text-header-muted max-[700px]:gap-1.5">
          <span className="size-2 rounded-full bg-header-indicator" />{" "}
          {cardCount} thoughtful cards
        </span>
        <button
          className="inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent py-2 text-sm text-header-muted transition-colors hover:text-green max-[700px]:size-9 max-[700px]:justify-center max-[700px]:rounded-lg max-[700px]:border max-[700px]:border-line max-[700px]:bg-white/70"
          onClick={onNewGame}
          type="button"
        >
          <span className="text-base max-[700px]:text-lg" aria-hidden="true">
            ↻
          </span>
          <span className="max-[700px]:sr-only">New game</span>
        </button>
      </div>
    </header>
  );
}
