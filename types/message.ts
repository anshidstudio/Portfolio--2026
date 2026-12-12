// FILE PURPOSE: TypeScript types describing a contact message and contact-form state.
export type MessageInput = {
  name: string
  email: string
  message: string
}

export type FormState = {
  ok: boolean
  text: string
  values?: MessageInput
}