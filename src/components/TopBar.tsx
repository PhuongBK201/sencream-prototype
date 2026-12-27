export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold tracking-[0.28em] text-ink sm:text-xl">
          SENCREAM
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="whitespace-nowrap rounded-full border border-brass/50 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-brass uppercase sm:text-[10px]">
            Saigon · D1
          </span>
          <a
            href="#customizer"
            className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-ink/85"
          >
            Craft Yours
          </a>
        </div>
      </div>
    </header>
  )
}
