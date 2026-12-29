import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { BUYER_REGIONS, DISCOVERY_CHANNELS, PRODUCTS, PURCHASE_PURPOSES, fmtVnd, toUsd } from '../data'
import type { ProductId, Scent } from '../data'
import type { ModalMode } from './Customizer'
import { EngravedLid } from './BrassBits'
import GiftSetVisual from './GiftSetVisual'

interface Props {
  mode: ModalMode
  scent: Scent
  product: ProductId
  engravingOn: boolean
  engravingText: string
  totalVnd: number
  loadTime: number
  onClose: () => void
  onDesignAnother: () => void
}

function SummaryRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1">
      <span className="shrink-0 text-xs tracking-[0.14em] text-muted uppercase">{label}</span>
      <span className={`text-right text-sm ${strong ? 'font-bold' : 'font-medium'}`}>{value}</span>
    </div>
  )
}

function PillRadio({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string
  value: string
  checked: boolean
  onChange: (v: string) => void
  children: string
}) {
  return (
    <label
      className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
        checked ? 'border-ink bg-ink text-cream' : 'border-hairline bg-alabaster text-ink hover:border-brass/60'
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      {children}
    </label>
  )
}

export default function ReserveModal({
  mode,
  scent,
  product,
  engravingOn,
  engravingText,
  totalVnd,
  loadTime,
  onClose,
  onDesignAnother,
}: Props) {
  const isGift = product === 'gift'
  const [contact, setContact] = useState('')
  const [region, setRegion] = useState('')
  const [purpose, setPurpose] = useState('')
  const [channel, setChannel] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [sendFailed, setSendFailed] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    const firstField = panel?.querySelector<HTMLElement>(
      'input:not([tabindex="-1"]), select, textarea',
    )
    ;(firstField ?? panel?.querySelector<HTMLElement>('button'))?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel) {
        const els = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (els.length === 0) return
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  useEffect(() => {
    if (submitted) panelRef.current?.querySelector<HTMLElement>('[data-pass-action]')?.focus()
  }, [submitted])

  const engravingSummary = engravingOn
    ? engravingText.trim()
      ? `Yes — “${engravingText.trim()}”`
      : 'Yes — text pending'
    : 'No'
  const scentSummary = isGift ? 'All four scents' : scent.name
  const sizeSummary = isGift ? 'Gift Set · 4 × 30 ml' : `${product} ml ${PRODUCTS[product].sub}`

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (mode === 'reservation' && !contact.trim())
      next.contact = 'Please leave an email, Instagram handle, or WhatsApp number.'
    if (!region) next.region = 'Please select your region.'
    if (!purpose) next.purpose = 'Please choose one option.'
    if (!channel) next.channel = 'Please choose one option.'
    if (mode === 'quick_feedback' && !note.trim())
      next.note = 'A few words is enough — what made you hesitate?'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const trimmedContact = contact.trim()
    const emailMirror = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact) ? trimmedContact : ''
    const payload: Record<string, string> = {
      'form-name': 'sencream-reservation',
      'bot-field': '',
      contact: trimmedContact,
      email: emailMirror,
      buyer_region: region,
      purchase_purpose: purpose,
      discovery_channel: channel,
      objection_or_note: note.trim(),
      selected_scent: isGift ? 'Gift Set (all four scents)' : scent.name,
      selected_size: isGift ? 'Gift Set · 4 × 30 ml' : `${product} ml`,
      engraving_enabled: engravingOn ? 'true' : 'false',
      engraving_text: engravingOn ? engravingText.trim() : '',
      total_price_vnd: String(totalVnd),
      submission_type: mode,
      time_on_page_seconds: String(Math.max(0, Math.round((Date.now() - loadTime) / 1000))),
    }
    console.log('[SENCREAM] captured submission', payload)

    const isLocal = ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)
    if (!isLocal) {
      setSendFailed(false)
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(payload).toString(),
        })
        if (!res.ok) {
          console.warn('[SENCREAM] form endpoint returned', res.status)
          setSendFailed(true)
          return
        }
      } catch (err) {
        console.warn('[SENCREAM] form endpoint unreachable', err)
        setSendFailed(true)
        return
      }
    }
    setSubmitted(true)
  }

  const errorText = (key: string) =>
    errors[key] ? <p className="mt-1.5 text-xs font-medium text-clay">{errors[key]}</p> : null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="fixed inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative mx-auto my-6 w-[calc(100%-2rem)] max-w-lg sm:my-10">
        <div ref={panelRef} className="relative rounded-3xl border border-hairline bg-cream p-6 shadow-2xl sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-hairline/50 hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          {submitted ? (
            <div className="text-center">
              {isGift ? (
                <GiftSetVisual engravingOn={engravingOn} engravingText={engravingText} className="w-44" />
              ) : (
                <EngravedLid text={engravingOn ? engravingText : ''} scentId={scent.id} className="mx-auto w-28" />
              )}
              {mode === 'reservation' ? (
                <>
                  <p className="mt-4 text-[11px] font-bold tracking-[0.24em] text-brass uppercase">
                    Pickup Pass · District 1 Launch Batch
                  </p>
                  <h2 id="modal-title" className="mt-2 font-display text-3xl font-semibold">
                    Reservation Confirmed
                  </h2>
                  <p className="font-display text-lg text-muted italic">See You in Saigon</p>
                  <div className="mt-4 rounded-2xl border border-dashed border-brass/60 bg-alabaster p-4 text-left">
                    <SummaryRow label="Scent" value={scentSummary} />
                    <SummaryRow label="Size" value={sizeSummary} />
                    <SummaryRow label="Engraving" value={engravingSummary} />
                    <SummaryRow label="Total" value={`${fmtVnd(totalVnd)} (~$${toUsd(totalVnd)} USD)`} strong />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    No payment was taken. We will reach out with your early-access pickup slot and a
                    complimentary scent test.
                  </p>
                </>
              ) : (
                <>
                  <h2 id="modal-title" className="mt-4 font-display text-3xl font-semibold">
                    Thank You
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Your note helps us craft the District 1 launch — and the keepsake worth carrying home.
                  </p>
                </>
              )}
              <button
                type="button"
                data-pass-action
                onClick={onDesignAnother}
                className="mt-5 w-full rounded-full bg-ink py-3 text-sm font-bold text-cream transition-colors hover:bg-ink/90"
              >
                Design Another Tin
              </button>
            </div>
          ) : (
            <>
              <h2 id="modal-title" className="pr-8 font-display text-2xl font-semibold sm:text-3xl">
                {mode === 'reservation' ? 'Reserve Your Keepsake' : 'Tell Us Why'}
              </h2>

              <div className="mt-4 rounded-2xl border border-hairline bg-alabaster p-4">
                <SummaryRow label="Scent" value={scentSummary} />
                <SummaryRow label="Size" value={sizeSummary} />
                <SummaryRow label="Engraving" value={engravingSummary} />
                <div className="my-1 h-px bg-hairline" aria-hidden="true" />
                <SummaryRow label="Total" value={`${fmtVnd(totalVnd)} (~$${toUsd(totalVnd)} USD)`} strong />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                {mode === 'reservation'
                  ? 'No payment required today. We are preparing our District 1 launch batch — leave your details to reserve early access & a complimentary scent test.'
                  : 'No payment, no commitment. Your hesitation is the most valuable thing you can tell us.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
                <div>
                  <label htmlFor="field-contact" className="text-xs font-semibold text-ink">
                    Email, Instagram handle, or WhatsApp number
                    {mode === 'reservation' ? ' *' : ' (optional)'}
                  </label>
                  <input
                    id="field-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="you@example.com · @yourhandle · +84…"
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster px-4 py-2.5 text-sm placeholder:text-muted/60"
                  />
                  {errorText('contact')}
                </div>

                <div>
                  <label htmlFor="field-region" className="text-xs font-semibold text-ink">
                    Where are you visiting from? *
                  </label>
                  <select
                    id="field-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster px-4 py-2.5 text-sm"
                  >
                    <option value="">Select your region</option>
                    {BUYER_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {errorText('region')}
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold text-ink">This tin is… *</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PURCHASE_PURPOSES.map((p) => (
                      <PillRadio key={p} name="purpose" value={p} checked={purpose === p} onChange={setPurpose}>
                        {p}
                      </PillRadio>
                    ))}
                  </div>
                  {errorText('purpose')}
                </fieldset>

                <fieldset>
                  <legend className="text-xs font-semibold text-ink">
                    How would you most likely discover a boutique like this in Saigon? *
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {DISCOVERY_CHANNELS.map((c) => (
                      <PillRadio key={c} name="channel" value={c} checked={channel === c} onChange={setChannel}>
                        {c}
                      </PillRadio>
                    ))}
                  </div>
                  {errorText('channel')}
                </fieldset>

                <div>
                  <label htmlFor="field-note" className="text-xs font-semibold text-ink">
                    What would make this an instant buy — or what made you hesitate?
                    {mode === 'quick_feedback' ? ' *' : ' (optional)'}
                  </label>
                  <input
                    id="field-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="One line is perfect"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster px-4 py-2.5 text-sm placeholder:text-muted/60"
                  />
                  {errorText('note')}
                </div>

                <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {sendFailed && (
                  <p
                    role="alert"
                    className="rounded-xl border border-clay/40 bg-clay/10 px-4 py-3 text-xs font-medium text-clay"
                  >
                    We couldn't send your details. Please check your connection and try again —
                    everything you typed is still here.
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full bg-ink py-3.5 text-sm font-bold text-cream transition-all hover:-translate-y-0.5 hover:bg-ink/90"
                >
                  {sendFailed ? 'Try Again' : mode === 'reservation' ? 'Confirm Reservation' : 'Send Feedback'}
                </button>
                <p className="text-center text-[11px] text-muted">
                  We only use your details to arrange your District 1 pickup.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
