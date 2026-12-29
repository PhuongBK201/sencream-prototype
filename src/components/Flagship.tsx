const STEPS = [
  { n: '1', title: 'Explore 4 Vietnamese Scents', note: 'Lotus tea · egg coffee · salted cacao · Vietnamese rice' },
  { n: '2', title: 'Test Non-Sticky Texture', note: 'Light, fast-absorbing, travel-ready' },
  { n: '3', title: 'Watch Your Brass Ring Engraved in 45 Seconds', note: 'Your name, laser-etched while you watch' },
]

export default function Flagship() {
  return (
    <>
      <section id="flagship" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="hairline mb-14" aria-hidden="true" />
        <p className="text-[11px] font-bold tracking-[0.26em] text-brass uppercase">The Flagship</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">The District 1 Scent Bar</h2>
        <p className="mt-2 font-display text-lg text-muted italic">Coming to Đồng Khởi / Lê Lợi</p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n} className="relative rounded-2xl border border-hairline bg-alabaster p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass font-display text-base font-bold text-cream">
                {s.n}
              </span>
              <p className="mt-3 text-sm leading-snug font-semibold">{s.title}</p>
              <p className="mt-1 text-xs text-muted">{s.note}</p>
              {i < STEPS.length - 1 && (
                <span
                  className="absolute top-1/2 -right-3.5 hidden -translate-y-1/2 text-brass sm:block"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-hairline">
        <div className="mx-auto max-w-6xl px-5 py-10 text-center sm:px-8">
          <p className="font-display text-lg font-semibold tracking-[0.26em]">SENCREAM</p>
          <p className="mt-1 text-xs text-muted">SENCREAM · Ho Chi Minh City</p>
          <p className="mt-4 text-[11px] text-muted/80">Concept Preview — SENCREAM Saigon Prototype</p>
        </div>
      </footer>
    </>
  )
}
