import { useCallback, useEffect, useRef, useState } from 'react'
import Cloud from './Cloud.tsx'
import { MAX_WORRY_LEN, pickReleaseQuip, playDissolveSound, playReleaseSound } from './cloud'
import { loadData, recordRelease, resetStats, type AppData } from './store'

type Phase = 'idle' | 'floating' | 'done'

const FLOAT_MS = 3200

function clearStats(): AppData {
  resetStats()
  return loadData()
}

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData())
  const [phase, setPhase] = useState<Phase>('idle')
  const [worry, setWorry] = useState('')
  const [releasedText, setReleasedText] = useState('')
  const [quip, setQuip] = useState<string | null>(null)
  const [soundOn, setSoundOn] = useState(true)
  const floatTimer = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    if (floatTimer.current !== null) {
      window.clearTimeout(floatTimer.current)
      floatTimer.current = null
    }
  }, [])

  useEffect(() => () => clearTimers(), [clearTimers])

  const release = () => {
    const trimmed = worry.trim()
    if (!trimmed || phase !== 'idle') return

    setReleasedText(trimmed)
    setQuip(null)
    setPhase('floating')
    setData((d) => recordRelease(d))
    if (soundOn) playReleaseSound()

    floatTimer.current = window.setTimeout(() => {
      setPhase('done')
      setQuip(pickReleaseQuip())
      if (soundOn) playDissolveSound()
    }, FLOAT_MS)
  }

  const startOver = () => {
    clearTimers()
    setPhase('idle')
    setWorry('')
    setReleasedText('')
    setQuip(null)
  }

  const trimmed = worry.trim()
  const canRelease = trimmed.length > 0 && phase === 'idle'
  const charsLeft = MAX_WORRY_LEN - worry.length

  return (
    <div className="app">
      <div className="shell-card">
        <header className="app-header">
          <div className="title-lockup">
            <Cloud size="logo" />
            <div>
              <p className="eyebrow">worry release ritual</p>
              <h1 className="brand-title">tiny cloud</h1>
            </div>
          </div>
          <button
            type="button"
            className="sound-toggle"
            onClick={() => setSoundOn((v) => !v)}
            aria-pressed={soundOn}
            title={soundOn ? 'mute sounds' : 'enable sounds'}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>
        </header>

        <main className="main">
          <div className="page">
            <div className="page-header">
              <div>
                <p className="eyebrow">let it go</p>
                <h2 className="page-title">release a worry</h2>
              </div>
              {data.released > 0 && (
                <p className="stat-pill">
                  <span className="eyebrow">released</span>
                  <strong>{data.released}</strong>
                </p>
              )}
            </div>

            <div className={`sky-stage${phase !== 'idle' ? ' is-active' : ''}`}>
              {phase === 'idle' ? (
                <div className="sky-idle">
                  <Cloud />
                  <p className="sky-hint">type below. we&apos;ll carry it up.</p>
                </div>
              ) : (
                <div className={`floating-cloud-wrap phase-${phase}`}>
                  <div className="floating-cloud">
                    <Cloud />
                    <p className="worry-on-cloud">{releasedText}</p>
                  </div>
                </div>
              )}
            </div>

            {phase === 'idle' && (
              <>
                <label className="worry-field">
                  <span className="eyebrow">what&apos;s weighing on you?</span>
                  <textarea
                    value={worry}
                    onChange={(e) => setWorry(e.target.value.slice(0, MAX_WORRY_LEN))}
                    placeholder="anything small or big…"
                    rows={3}
                    maxLength={MAX_WORRY_LEN}
                  />
                  <span className="char-count">{charsLeft}</span>
                </label>

                <button
                  type="button"
                  className="big-button"
                  onClick={release}
                  disabled={!canRelease}
                >
                  let it float away
                </button>
                <p className="hint">nothing is saved. just released.</p>
              </>
            )}

            {phase === 'floating' && (
              <p className="hint floating-hint">watch it rise…</p>
            )}

            {phase === 'done' && quip && (
              <div className="done-panel" aria-live="polite">
                <p className="done-quip">{quip}</p>
                <button type="button" className="big-button" onClick={startOver}>
                  release another
                </button>
              </div>
            )}

            {data.released > 5 && phase === 'idle' && (
              <button type="button" className="text-button" onClick={() => setData(clearStats())}>
                reset count
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
