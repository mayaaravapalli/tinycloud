const KEY = 'tinycloud'

export type AppData = {
  released: number
}

const defaultData = (): AppData => ({
  released: 0,
})

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultData()
    const parsed = JSON.parse(raw) as Partial<AppData>
    return {
      released: parsed.released ?? 0,
    }
  } catch {
    return defaultData()
  }
}

function save(data: AppData) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function recordRelease(data: AppData): AppData {
  const next = { ...data, released: data.released + 1 }
  save(next)
  return next
}

export function resetStats() {
  save(defaultData())
}
