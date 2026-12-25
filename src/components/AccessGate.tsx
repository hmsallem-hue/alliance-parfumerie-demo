import { useState, type FormEvent, type ReactNode } from 'react'
import { checkAccessCode, isUnlocked, unlock } from '../lib/access'

/* Shows the site only after the demo code is entered. */
export function AccessGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => isUnlocked())
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const [checking, setChecking] = useState(false)

  if (unlocked) return <>{children}</>

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setChecking(true)
    const ok = await checkAccessCode(code)
    setChecking(false)
    if (ok) {
      unlock()
      setUnlocked(true)
    } else {
      setError(true)
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="glass glass-text w-full max-w-sm rounded-3xl p-8">
        <p className="font-display text-4xl">Alliance</p>
        <p className="font-display text-xl italic text-label-2">parfumerie</p>
        <p className="mt-6 text-sm text-label-2">Site de démonstration. Entrez le code d'accès pour continuer.</p>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
          <label htmlFor="access-code" className="text-sm font-medium">
            Code d'accès
          </label>
          <input
            id="access-code"
            type="password"
            autoComplete="off"
            required
            value={code}
            onChange={(event) => {
              setCode(event.target.value)
              setError(false)
            }}
            aria-invalid={error}
            aria-describedby={error ? 'access-error' : undefined}
            className="rounded-full bg-surface px-5 py-3 text-sm shadow-[inset_0_0_0_0.5px_rgba(60,60,67,0.13)] outline-none focus-visible:ring-2 focus-visible:ring-plum"
          />
          {error && (
            <p id="access-error" role="alert" className="text-sm text-plum">
              Code incorrect.
            </p>
          )}
          <button
            type="submit"
            disabled={checking}
            className="mt-2 rounded-full bg-plum px-6 py-3 text-sm font-medium text-on-tint transition-transform duration-150 ease-out active:scale-[0.97] disabled:opacity-60"
          >
            {checking ? 'Vérification…' : 'Entrer'}
          </button>
        </form>
      </div>
    </main>
  )
}
