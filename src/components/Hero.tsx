import GiftSetVisual from './GiftSetVisual'

const BADGES = ['Carry-On Friendly (≤ 50 ml)', 'Light, Non-Sticky Texture', 'Clean Botanical Formula']

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:pt-20 lg:pb-24">
        <div>
          <p className="text-[11px] font-bold tracking-[0.26em] text-brass uppercase">
            Artisanal Scent Souvenir · District 1
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.06] font-semibold sm:text-5xl lg:text-6xl">
            Take Saigon Home,
            <br />
            Not Another Magnet.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Artisanal Vietnamese-scented hand cream in a recyclable aluminum tin with a printed
            illustrated lid, framed in solid brass and laser-engraved in 45 seconds.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {BADGES.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2 rounded-full border border-hairline bg-alabaster px-3 py-1.5 text-[11px] font-medium text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#customizer"
              className="rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-cream shadow-[0_14px_30px_-16px_rgba(58,26,20,0.65)] transition-all hover:-translate-y-0.5 hover:bg-ink/90"
            >
              Design Your Keepsake
            </a>
            <a
              href="#scents"
              className="text-sm font-semibold text-ink underline decoration-brass/60 underline-offset-4 transition-colors hover:text-brass"
            >
              Explore the four scents →
            </a>
          </div>
        </div>
        <GiftSetVisual
          engravingOn={false}
          engravingText=""
          className="w-72 justify-self-center sm:w-80 lg:w-[23rem]"
        />
      </div>
    </section>
  )
}

