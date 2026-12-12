// FILE PURPOSE: Contains shared contact-message parsing, validation, and database-save helpers.
import { connectDB } from '@/lib/db'
import { Message } from '@/models/Message'
import type { MessageInput } from '@/types/message'

export function parseMessage(data: Record<string, unknown>): MessageInput {
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
  return { name: text(data.name), email: text(data.email), message: text(data.message) }
}

export function validateMessage({ name, email, message }: MessageInput): string | null {
  if (!name || name.length > 80) return 'Enter your name (up to 80 characters).'
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.'
  if (message.length < 10 || message.length > 2000) return 'Write a message of 10 to 2000 characters.'
  return null
}

export async function saveMessage(input: MessageInput) {
  await connectDB()
  await Message.create(input)
}