export const RELEASE_QUIPS = [
  'lighter already.',
  'gone with the breeze.',
  'not yours to carry anymore.',
  'the sky took that one.',
  'a little less weight now.',
  'floating free.',
  'you can breathe now.',
  'let the wind handle it.',
  'softer already, right?',
  'that cloud has it now.',
]

export function pickReleaseQuip(): string {
  return RELEASE_QUIPS[Math.floor(Math.random() * RELEASE_QUIPS.length)]!
}

export const MAX_WORRY_LEN = 140

let audioCtx: AudioContext | null = null

function getAudio() {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

export function playReleaseSound() {
  try {
    const ctx = getAudio()
    const now = ctx.currentTime

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(392, now)
    osc.frequency.exponentialRampToValueAtTime(523, now + 0.2)
    gain.gain.setValueAtTime(0.1, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.36)

    const whoosh = ctx.createOscillator()
    const whooshGain = ctx.createGain()
    whoosh.type = 'sine'
    whoosh.frequency.setValueAtTime(220, now + 0.1)
    whoosh.frequency.exponentialRampToValueAtTime(880, now + 0.5)
    whooshGain.gain.setValueAtTime(0.04, now + 0.1)
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55)
    whoosh.connect(whooshGain)
    whooshGain.connect(ctx.destination)
    whoosh.start(now + 0.1)
    whoosh.stop(now + 0.56)
  } catch {
    // audio optional
  }
}

export function playDissolveSound() {
  try {
    const ctx = getAudio()
    const now = ctx.currentTime
    ;[659, 523, 440].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const t = now + i * 0.12
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.06, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.36)
    })
  } catch {
    // audio optional
  }
}
