const BADGES = ['Carry-On Friendly (≤ 50 ml)', 'Light, Non-Sticky Texture', 'Clean Botanical Formula']

function HeroMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 230" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hero-alu" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CFCDC8" />
          <stop offset="0.25" stopColor="#F4F2ED" />
          <stop offset="0.6" stopColor="#E2E0DB" />
          <stop offset="1" stopColor="#C2C0BB" />
        </linearGradient>
        <linearGradient id="hero-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9A7840" />
          <stop offset="0.3" stopColor="#E3C88F" />
          <stop offset="0.55" stopColor="#B89352" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="218" rx="38" ry="6" fill="#1E3A2F" opacity="0.08" />
      <rect x="34" y="200" width="52" height="10" rx="2" fill="url(#hero-alu)" stroke="#B3B1AC" strokeWidth="0.6" />
      <rect x="34" y="78" width="52" height="124" rx="10" fill="url(#hero-alu)" stroke="#B3B1AC" strokeWidth="0.6" />
      <path d="M38 82 C40 66 52 60 60 60 C68 60 80 66 82 82 Z" fill="url(#hero-alu)" stroke="#B3B1AC" strokeWidth="0.6" />
      <rect x="52" y="50" width="16" height="12" rx="2" fill="#CFCDC8" stroke="#B3B1AC" strokeWidth="0.6" />
      <polygon points="44,14 76,14 84,22 84,46 76,54 44,54 36,46 36,22" fill="url(#hero-brass)" stroke="#8F6F3A" strokeWidth="0.8" />
      <line x1="52" y1="15" x2="52" y2="53" stroke="#8F6F3A" strokeWidth="0.6" opacity="0.45" />
      <line x1="68" y1="15" x2="68" y2="53" stroke="#8F6F3A" strokeWidth="0.6" opacity="0.45" />
      <rect x="40" y="96" width="40" height="84" rx="4" fill="#FBF9F5" stroke="#E4DDD0" strokeWidth="0.8" />
      <rect x="40" y="96" width="40" height="5" rx="2" fill="#7C9482" />
      <text x="60" y="116" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="8" fill="#1E3A2F" style={{ letterSpacing: '0.2em' }}>
        SENCREAM
      </text>
      <line x1="46" y1="122" x2="74" y2="122" stroke="#B89352" strokeWidth="0.5" opacity="0.7" />
      <g transform="translate(48, 130) scale(0.5)" fill="#B89352">
        <path d="M24 3c-2.6 4.8-2.6 10.4 0 15.2 2.6-4.8 2.6-10.4 0-15.2Z" />
        <path d="M9 9.5c1.1 5 4.1 8.9 8.6 10.4C16.1 15.3 12.9 11.6 9 9.5Z" opacity="0.85" />
        <path d="M39 9.5c-3.9 2.1-7.1 5.8-8.6 10.4 4.5-1.5 7.5-5.4 8.6-10.4Z" opacity="0.85" />
      </g>
      <text x="60" y="168" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="7" fill="#1E3A2F" style={{ letterSpacing: '0.1em' }}>
        50 ml
      </text>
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
            Artisanal Vietnamese-scented hand cream in a recyclable aluminum tube with a solid brass
            cap — laser-engraved in 45 seconds.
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
