'use server'

import { after } from 'next/server'
import { parseMessage, saveMessage, validateMessage } from '@/lib/messages'
import type { FormState } from '@/types/message'

export async function sendMessage(_previous: FormState, formData: FormData): Promise<FormState> {
  // honeypot: people never see this field, bots fill it
  if (formData.get('website')) return { ok: true, text: 'Thanks! Your message was sent.' }

  const values = parseMessage(Object.fromEntries(formData))
  const error = validateMessage(values)
  if (error) return { ok: false, text: error, values }

  try {
    await saveMessage(values)
  } catch (cause) {
    console.error(cause)
    return { ok: false, text: 'Could not send right now. Please email me instead.', values }
  }

  // runs after the response has been sent
  after(() => console.log('New contact message saved'))

  return { ok: true, text: 'Thanks! Your message was sent.' }
}