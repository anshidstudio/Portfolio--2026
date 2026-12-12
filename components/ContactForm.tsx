// FILE PURPOSE: Interactive contact form. Uses React state from a Server Action to show pending and result states.
// This file runs as a Client Component because it uses browser-side interactivity.
'use client'

import { useActionState } from 'react'
import { sendMessage } from '@/app/contact/actions'
import type { FormState } from '@/types/message'

// Initial state shown before the contact form is submitted.
const initialState: FormState = { ok: false, text: '' }
// Shared Tailwind classes applied to each form field.
const field = 'w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-accent'

// Main component/page exported from this file.
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState)

  return (
    <form action={formAction} className="mx-auto max-w-xl space-y-4 px-5 py-14">
      <h1 className="text-2xl font-bold">Send a Message</h1>
      <input name="name" aria-label="Name" placeholder="Name" required maxLength={80} defaultValue={state.values?.name} className={field} />
      <input name="email" type="email" aria-label="Email" placeholder="Email" required maxLength={120} defaultValue={state.values?.email} className={field} />
      <textarea name="message" aria-label="Message" placeholder="Message" required minLength={10} maxLength={2000} rows={5} defaultValue={state.values?.message} className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-white hover:bg-accent-strong disabled:opacity-60"
      >
        {pending ? 'Sending...' : 'Send Message'}
      </button>
      <p aria-live="polite" className={`text-sm ${state.ok ? 'text-emerald-300' : 'text-pink-300'}`}>
        {state.text}
      </p>
    </form>
  )
}