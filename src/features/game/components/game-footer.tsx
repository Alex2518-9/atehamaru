/** Renders the closing message at the bottom of the game screen. */
export function GameFooter() {
  return (
    <footer className="mt-6 flex min-h-14 items-center justify-between border-t border-line text-xs font-semibold tracking-widest text-footer-muted max-[700px]:mt-3 max-[700px]:min-h-14 max-[700px]:flex-col max-[700px]:justify-center max-[700px]:gap-1 max-[700px]:tracking-wide">
      <span>MADE FOR THE LITTLE THINGS THAT BRING US CLOSER</span>
      <span>
        TAKE YOUR TIME{" "}
        <span className="text-xs text-orange" aria-hidden="true">
          ♡
        </span>
      </span>
    </footer>
  );
}
