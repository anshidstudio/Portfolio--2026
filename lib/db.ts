// FILE PURPOSE: Creates and reuses the MongoDB/Mongoose connection used by the contact-message feature.
import mongoose from 'mongoose'

// reuse one connection across hot reloads and requests
const globalForDb = globalThis as unknown as { mongoosePromise?: Promise<typeof mongoose> }

export async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI is missing in .env.local')

  globalForDb.mongoosePromise ??= mongoose.connect(uri).catch((error) => {
    globalForDb.mongoosePromise = undefined
    throw error
  })
  return globalForDb.mongoosePromise
}