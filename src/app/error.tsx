'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <span className="eyebrow">Error</span>
        <h2 className="display mt-6 text-5xl">Something went wrong.</h2>
        <button type="button" onClick={() => reset()} className="btn-primary mt-8">
          Try again
        </button>
      </div>
    </div>
  )
}
