import { useActionState } from 'react'
import { useLanguage } from '../i18n/context'
import { SendIcon } from './icons'

type Status = 'idle' | 'success' | 'invalid' | 'error'

interface FormState {
  status: Status
  /** Echoed back so the fields are restored after React resets the form. */
  values: { name: string; email: string; message: string }
}

const empty: FormState['values'] = { name: '', email: '', message: '' }
const initialState: FormState = { status: 'idle', values: empty }

async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  }
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, company: formData.get('company') ?? '' }),
    })
    if (res.ok) return { status: 'success', values: empty }
    return { status: res.status === 400 ? 'invalid' : 'error', values }
  } catch {
    return { status: 'error', values }
  }
}

const inputClass =
  'mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-base text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-accent-600 focus:ring-2 focus:ring-accent-600/30 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-accent-400 dark:focus:ring-accent-400/30'

const labelClass = 'block text-sm font-medium text-zinc-900 dark:text-zinc-100'

/** React 19 form action + useActionState: pending state and result without manual wiring. */
export function ContactForm() {
  const { t } = useLanguage()
  const f = t.contact.form
  const [state, formAction, isPending] = useActionState(sendMessage, initialState)

  const message =
    state.status === 'success'
      ? f.success
      : state.status === 'invalid'
        ? f.invalid
        : state.status === 'error'
          ? f.error
          : ''

  return (
    <form
      action={formAction}
      aria-labelledby="contact-form-heading"
      className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h3
        id="contact-form-heading"
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
      >
        {f.heading}
      </h3>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {f.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={state.values.name}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {f.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            defaultValue={state.values.email}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className={labelClass}>
            {f.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={5000}
            aria-describedby="contact-message-hint"
            defaultValue={state.values.message}
            className={`${inputClass} resize-y`}
          />
          <p id="contact-message-hint" className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {f.messageHint}
          </p>
        </div>

        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-accent-400 dark:text-zinc-950 dark:hover:bg-accent-300"
      >
        <SendIcon className="size-4" />
        {isPending ? f.sending : f.send}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`mt-4 text-sm ${
          state.status === 'success'
            ? 'text-accent-800 dark:text-accent-300'
            : 'text-red-700 dark:text-red-400'
        }`}
      >
        {message}
      </p>
    </form>
  )
}
