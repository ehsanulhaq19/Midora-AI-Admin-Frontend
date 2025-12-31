'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen app-bg-primary flex items-center justify-center p-8">
      <div className="text-center space-y-4">
        <h2 className="app-text-2xl app-text-error font-semibold">Something went wrong!</h2>
        <button
          onClick={reset}
          className="app-bg-button app-text-inverse px-6 py-2 rounded-lg app-text-md"
        >
          Try again
        </button>
      </div>
    </div>
  )
}

