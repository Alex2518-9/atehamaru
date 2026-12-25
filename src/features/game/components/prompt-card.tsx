import type { GameCard } from "../game-data";

interface PromptCardProps {
  card: GameCard;
  isJapanese: boolean;
  round: number;
  onToggleLanguage: () => void;
}

/** Renders the current statement as a card that flips between English and Japanese. */
export function PromptCard({
  card,
  isJapanese,
  round,
  onToggleLanguage,
}: PromptCardProps) {
  return (
    <div className="max-[700px]:contents">
      <div className="order-2 mx-0.5 mb-2.5 flex items-center justify-between max-[700px]:mx-px max-[700px]:mb-px">
        <span className="rounded-full bg-category-surface px-2.5 py-1.5 text-xs font-semibold text-category-text max-[700px]:px-2 max-[700px]:py-1">
          {card.category.en}
        </span>
        <button
          className="min-h-8 cursor-pointer border-0 bg-transparent px-1 py-1.5 text-xs text-language-toggle hover:text-green max-[700px]:px-1"
          onClick={onToggleLanguage}
          type="button"
        >
          <span className="mr-1 text-sm text-green" aria-hidden="true">文</span>
          {isJapanese ? "Read in English" : <span lang="ja">日本語で読む</span>}
        </button>
      </div>
      <button
        aria-labelledby={isJapanese ? "statement-ja" : "statement-en"}
        aria-describedby="statement-language-instruction"
        aria-pressed={isJapanese}
        className={`statement-card order-3 min-h-72 w-full cursor-pointer overflow-hidden rounded-2xl border-0 p-0 text-center text-card-foreground max-[700px]:min-h-48 ${isJapanese ? "is-flipped" : ""}`}
        onClick={onToggleLanguage}
        type="button"
      >
        <span id="statement-language-instruction" className="sr-only">
          {isJapanese
            ? "Activate to show the statement in English."
            : "Activate to show the statement in Japanese."}
        </span>
        <span className={`card-inner absolute inset-0 block ${isJapanese ? "show-japanese" : ""}`}>
          <span
            aria-hidden={isJapanese}
            lang="en"
            className="card-face absolute inset-0 flex flex-col items-center justify-center px-9 pt-9 pb-6 max-[700px]:px-5 max-[700px]:py-6"
          >
            <span className="absolute top-4 left-5 text-base text-card-ornament/50 max-[700px]:top-3 max-[700px]:left-4" aria-hidden="true">✳</span>
            <span className="mb-5 text-xs font-bold tracking-widest text-card-meta max-[700px]:mb-3">A LITTLE HONESTY</span>
            <span id="statement-en" className="max-w-sm font-serif text-2xl leading-normal font-normal tracking-tight [text-wrap:pretty] md:text-3xl">
              {card.en}
            </span>
            <span className="absolute right-9 bottom-6 left-9 flex items-center justify-between text-xs text-card-meta max-[700px]:right-6 max-[700px]:bottom-4 max-[700px]:left-6">
              <span>{card.category.en}</span>
              <span className="text-xs tracking-widest">NO. {String(round + 1).padStart(3, "0")}</span>
            </span>
            <span className="absolute right-5 bottom-4 text-base text-card-ornament/50 max-[700px]:right-4 max-[700px]:bottom-3" aria-hidden="true">✳</span>
          </span>
          <span
            aria-hidden={!isJapanese}
            lang="ja"
            className="card-face absolute inset-0 flex rotate-y-180 flex-col items-center justify-center px-9 pt-9 pb-6 max-[700px]:px-5 max-[700px]:py-6"
          >
            <span className="absolute top-4 left-5 text-base text-card-ornament/50 max-[700px]:top-3 max-[700px]:left-4" aria-hidden="true">✳</span>
            <span className="mb-5 text-xs font-bold tracking-widest text-card-meta max-[700px]:mb-3">日本語</span>
            <span id="statement-ja" className="max-w-sm font-serif text-2xl leading-relaxed font-normal tracking-tight [font-family:'Hiragino_Mincho_ProN','Yu_Mincho',serif] [text-wrap:pretty]">
              {card.ja}
            </span>
            <span className="absolute right-9 bottom-6 left-9 flex items-center justify-between text-xs text-card-meta max-[700px]:right-6 max-[700px]:bottom-4 max-[700px]:left-6">
              <span>{card.category.ja}</span>
              <span className="text-xs tracking-widest">NO. {String(round + 1).padStart(3, "0")}</span>
            </span>
            <span className="absolute right-5 bottom-4 text-base text-card-ornament/50 max-[700px]:right-4 max-[700px]:bottom-3" aria-hidden="true">✳</span>
          </span>
        </span>
      </button>
      <div className="order-6 mt-3 text-center text-xs text-card-hint max-[700px]:hidden">
        <span className="mr-1 text-sm" aria-hidden="true">↻</span> Tap the card to flip it
      </div>
    </div>
  );
}
