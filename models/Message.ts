// FILE PURPOSE: Defines the Mongoose schema/model for contact messages.
import { model, models, Schema, type Model } from 'mongoose'
import type { MessageInput } from '@/types/message'

const messageSchema = new Schema<MessageInput>(
  {
    name: { type: String, required: true, maxlength: 80 },
    email: { type: String, required: true, maxlength: 120 },
    message: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: true },
)

export const Message =
  (models.Message as Model<MessageInput>) || model<MessageInput>('Message', messageSchema)