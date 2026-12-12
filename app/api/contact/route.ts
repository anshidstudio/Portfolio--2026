import { parseMessage, saveMessage, validateMessage } from '@/lib/messages'

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Send a JSON body.' }, { status: 400 })
  }

  const input = parseMessage(body as Record<string, unknown>)
  const error = validateMessage(input)
  if (error) return Response.json({ error }, { status: 400 })

  try {
    await saveMessage(input)
  } catch (cause) {
    console.error(cause)
    return Response.json({ error: 'Could not save the message.' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}