const BADGES = ['Carry-On Friendly (≤ 50 ml)', 'Light, Non-Sticky Texture', 'Clean Botanical Formula']

function HeroMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hero-alu" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CFCDC8" />
          <stop offset="0.25" stopColor="#F4F2ED" />
          <stop offset="0.6" stopColor="#E2E0DB" />
          <stop offset="1" stopColor="#C2C0BB" />
        </linearGradient>
        <linearGradient id="hero-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D3A0" />
          <stop offset="0.45" stopColor="#CBA96A" />
          <stop offset="0.7" stopColor="#B89352" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="97" rx="42" ry="6" fill="#1E3A2F" opacity="0.08" />
      <path d="M20,52 A40,16 0 0 0 100,52 L100,78 A40,16 0 0 1 20,78 Z" fill="url(#hero-alu)" stroke="#B3B1AC" strokeWidth="0.6" />
      <path d="M20,58 A40,16 0 0 0 100,58 L100,66 A40,16 0 0 1 20,66 Z" fill="#7C9482" />
      <text x="60" y="86" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="7" fill="#1E3A2F" style={{ letterSpacing: '0.2em' }}>
        SENCREAM
      </text>
      <path d="M20,52 A40,16 0 0 0 100,52 L100,56 A40,16 0 0 1 20,56 Z" fill="url(#hero-brass)" stroke="#8F6F3A" strokeWidth="0.5" />
      <g transform="translate(60 52) scale(1 0.4)">
        <circle r="40" fill="url(#hero-brass)" stroke="#8F6F3A" strokeWidth="1" />
        <circle r="34" fill="none" stroke="#F2E4C0" strokeWidth="0.8" opacity="0.5" />
        <circle r="30" fill="none" stroke="#7C9482" strokeWidth="2.5" opacity="0.85" />
        <text y="-16" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="6" fill="#5E4720" opacity="0.85" style={{ letterSpacing: '0.25em' }}>
          SENCREAM
        </text>
        <g transform="translate(-12 -8) scale(0.5)" fill="#6E5527">
          <path d="M24 3c-2.6 4.8-2.6 10.4 0 15.2 2.6-4.8 2.6-10.4 0-15.2Z" />
          <path d="M9 9.5c1.1 5 4.1 8.9 8.6 10.4C16.1 15.3 12.9 11.6 9 9.5Z" opacity="0.85" />
          <path d="M39 9.5c-3.9 2.1-7.1 5.8-8.6 10.4 4.5-1.5 7.5-5.4 8.6-10.4Z" opacity="0.85" />
        </g>
        <text y="24" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="5" fill="#5E4720" opacity="0.85" style={{ letterSpacing: '0.1em' }}>
          50 ml
        </text>
      </g>
    </svg>
  )
}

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
            Artisanal Vietnamese-scented hand cream in a recyclable aluminum tin with a solid brass
            lid — laser-engraved in 45 seconds.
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
              className="rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-cream shadow-[0_14px_30px_-16px_rgba(30,58,47,0.7)] transition-all hover:-translate-y-0.5 hover:bg-ink/90"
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
        <HeroMotif className="w-32 justify-self-center sm:w-40 lg:w-52" />
      </div>
    </section>
  )
}
