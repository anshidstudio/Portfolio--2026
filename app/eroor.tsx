'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-5 py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <button type="button" onClick={reset} className="mt-6 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white">
        Try again
      </button>
    </div>
  )
}