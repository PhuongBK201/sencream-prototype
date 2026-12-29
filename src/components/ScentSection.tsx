import { useState } from 'react'
import { SCENTS } from '../data'
import { LABEL } from '../assets/lidArt'

const INGREDIENTS = [
  { name: 'Shea Butter', note: 'Comforts and softens dry hands' },
  { name: 'Vietnamese Rice Bran Oil', note: 'A light, silky emollient from local rice' },
  { name: 'Squalane', note: 'Weightless, fast-absorbing moisture' },
  { name: 'Vitamin E', note: 'Keeps the botanical formula fresh' },
  { name: 'IFRA-compliant Fragrance', note: 'Fine fragrance, safety-assessed to IFRA standards' },
]

function IngredientDrawer() {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-6 rounded-2xl border border-hairline bg-alabaster">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="ingredient-panel"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold">Full Ingredient Transparency</span>
        <svg
          viewBox="0 0 16 16"
          className={`h-4 w-4 text-brass transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id="ingredient-panel"
        inert={!open}
        className={`grid transition-all duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-hairline px-5 py-5">
            <ul className="grid gap-3 sm:grid-cols-2">
              {INGREDIENTS.map((i) => (
                <li key={i.name} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">{i.name}</p>
                    <p className="text-xs text-muted">{i.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Paraben-free', 'Mineral-oil-free', 'Fast-absorbing, non-greasy finish'].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-brass/40 bg-cream px-3 py-1 text-[11px] font-semibold text-brass"
                >
                  {b}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              A cosmetic keepsake — crafted for scent, softness and memory. Light, non-sticky texture
              that absorbs in seconds, so you can carry on exploring Saigon.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

interface Props {
  selectedId: string
  onSelect: (id: string) => void
}

export default function ScentSection({ selectedId, onSelect }: Props) {
  return (
    <section id="scents" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="hairline mb-14" aria-hidden="true" />
      <p className="text-[11px] font-bold tracking-[0.26em] text-brass uppercase">Olfactory Heritage</p>
      <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
        Four Scents, One Memory of Vietnam
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Each scent is a place and a moment — from West Lake lotus ponds to a hidden Saigon alley
        café. Tap a scent to preview it on your tin below.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SCENTS.map((s) => {
          const selected = s.id === selectedId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s.id)}
              aria-pressed={selected}
              className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                selected
                  ? 'border-brass bg-alabaster shadow-[0_14px_34px_-22px_rgba(58,26,20,0.5)]'
                  : 'border-hairline bg-cream hover:border-brass/60 hover:bg-alabaster'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-14 w-14 overflow-hidden rounded-full shadow-[0_6px_14px_-8px_rgba(60,26,18,0.5)] ring-1 ring-hairline"
                  aria-hidden="true"
                >
                  <img src={LABEL[s.id]} alt="" className="block h-full w-full" draggable={false} />
                </span>
                {selected && (
                  <span className="text-[10px] font-bold tracking-[0.18em] text-brass uppercase">
                    Selected
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl leading-tight font-semibold">{s.name}</h3>
              <p className="font-display text-sm text-muted italic">{s.viet}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{s.story}</p>
              <dl className="mt-4 space-y-1.5 border-t border-hairline pt-3 text-[11px]">
                {(['top', 'heart', 'base'] as const).map((k) => (
                  <div key={k} className="flex gap-2">
                    <dt className="w-12 shrink-0 font-semibold tracking-[0.14em] text-brass uppercase">
                      {k}
                    </dt>
                    <dd className="text-muted">{s.notes[k]}</dd>
                  </div>
                ))}
              </dl>
            </button>
          )
        })}
      </div>
      <IngredientDrawer />
    </section>
  )
}
