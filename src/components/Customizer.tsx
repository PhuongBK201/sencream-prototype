import { ENGRAVING_MAX, ENGRAVING_PRESETS, ENGRAVING_VND, SCENTS, SIZES, fmtVnd, toUsd } from '../data'
import type { Scent, SizeId } from '../data'
import TubeVisualizer from './TubeVisualizer'

export type ModalMode = 'reservation' | 'quick_feedback'

interface Props {
  scent: Scent
  size: SizeId
  engravingOn: boolean
  engravingText: string
  totalVnd: number
  onScent: (id: string) => void
  onSize: (size: SizeId) => void
  onEngravingToggle: () => void
  onEngravingText: (text: string) => void
  onOpenModal: (mode: ModalMode) => void
}

const sanitize = (v: string) =>
  v
    .toUpperCase()
    .replace(/[^A-Z0-9 &.'-]/g, '')
    .slice(0, ENGRAVING_MAX)

export default function Customizer({
  scent,
  size,
  engravingOn,
  engravingText,
  totalVnd,
  onScent,
  onSize,
  onEngravingToggle,
  onEngravingText,
  onOpenModal,
}: Props) {
  return (
    <section id="customizer" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="hairline mb-14" aria-hidden="true" />
      <p className="text-[11px] font-bold tracking-[0.26em] text-brass uppercase">The Customizer</p>
      <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Craft Your Keepsake</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Preview your tube in real time. At our District 1 scent bar, your brass cap is laser-engraved
        in 45 seconds while you watch.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="rounded-3xl border border-hairline bg-alabaster p-6 sm:p-8">
          <TubeVisualizer scent={scent} size={size} engravingOn={engravingOn} engravingText={engravingText} />
          <p className="mt-3 text-center text-[11px] tracking-[0.2em] text-muted uppercase">
            Live preview · {scent.name} · {size} ml
          </p>
        </div>

        <div className="space-y-7">
          <fieldset>
            <legend className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
              1 · Select Scent
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SCENTS.map((s) => {
                const active = s.id === scent.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onScent(s.id)}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
                      active
                        ? 'border-ink bg-ink text-cream'
                        : 'border-hairline bg-alabaster text-ink hover:border-brass/60'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: s.accent }}
                      aria-hidden="true"
                    />
                    {s.name}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">2 · Select Size</p>
            <div role="radiogroup" aria-label="Select size" className="mt-3 grid grid-cols-2 gap-3">
              {(Object.keys(SIZES) as SizeId[]).map((id) => {
                const s = SIZES[id]
                const checked = size === id
                return (
                  <label
                    key={id}
                    className={`relative cursor-pointer rounded-2xl border p-4 transition-all duration-300 ${
                      checked
                        ? 'border-ink bg-alabaster shadow-[0_14px_34px_-22px_rgba(30,58,47,0.55)]'
                        : 'border-hairline bg-cream hover:border-brass/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="tube-size"
                      value={id}
                      checked={checked}
                      onChange={() => onSize(id)}
                      className="sr-only"
                    />
                    {s.badge && (
                      <span className="absolute -top-2.5 right-3 rounded-full bg-brass px-2.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-cream uppercase">
                        {s.badge}
                      </span>
                    )}
                    <span className="font-display text-2xl font-semibold">{s.ml} ml</span>
                    <span className="block text-xs font-semibold text-muted">{s.label}</span>
                    <span className="mt-2 block text-sm font-bold">{fmtVnd(s.vnd)}</span>
                    <span className="block text-[11px] text-muted">
                      ~${toUsd(s.vnd)} USD · {s.tagline}
                    </span>
                  </label>
                )
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                  3 · 45-Second Brass Engraving
                </p>
                <p className="mt-1 text-sm font-semibold">
                  +{fmtVnd(ENGRAVING_VND)} <span className="font-normal text-muted">(+$2 USD)</span>
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={engravingOn}
                aria-label="Toggle custom brass engraving"
                onClick={onEngravingToggle}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${
                  engravingOn ? 'bg-brass' : 'bg-hairline'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-alabaster shadow transition-transform duration-300 ${
                    engravingOn ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
            {engravingOn && (
              <div className="mt-4 rounded-2xl border border-hairline bg-alabaster p-4">
                <label htmlFor="engraving-input" className="text-xs font-semibold text-muted">
                  Engrave your brass cap — uppercase, max {ENGRAVING_MAX} characters
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    id="engraving-input"
                    value={engravingText}
                    onChange={(e) => onEngravingText(sanitize(e.target.value))}
                    maxLength={ENGRAVING_MAX}
                    placeholder="e.g. CLAIRE or SGN 27"
                    autoComplete="off"
                    spellCheck={false}
                    className="engraved w-full rounded-xl border border-hairline bg-cream px-4 py-3 text-base font-semibold text-ink placeholder:font-body placeholder:text-sm placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/60"
                  />
                  <span className="shrink-0 text-xs text-muted tabular-nums">
                    {engravingText.length}/{ENGRAVING_MAX}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ENGRAVING_PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => onEngravingText(p)}
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                        engravingText === p
                          ? 'border-brass bg-brass/15 text-brass'
                          : 'border-brass/50 text-brass hover:bg-brass/10'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-hairline bg-alabaster p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold tracking-[0.2em] text-muted uppercase">Total</span>
              <span className="font-display text-3xl font-semibold">{fmtVnd(totalVnd)}</span>
            </div>
            <p className="text-right text-xs text-muted">
              ~${toUsd(totalVnd)} USD · {size} ml{engravingOn ? ' + engraving' : ''}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('reservation')}
              className="mt-4 w-full rounded-full bg-ink py-3.5 text-sm font-bold text-cream transition-all hover:-translate-y-0.5 hover:bg-ink/90"
            >
              Reserve for District 1 Pickup
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('quick_feedback')}
              className="mt-3 w-full text-center text-xs text-muted underline decoration-brass/60 underline-offset-4 transition-colors hover:text-ink"
            >
              Not ready to reserve? Tell us why in 10 seconds
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
