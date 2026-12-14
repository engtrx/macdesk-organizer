const THEMES: { key: string; label: string }[] = [
  { key: 'sonoma', label: '☀️ Sonoma' },
  { key: 'bigsur', label: '🌅 Big Sur' },
  { key: 'ventura', label: '🔥 Ventura' },
  { key: 'monterey', label: '🍇 Monterey' },
  { key: 'dark', label: '🌙 Dark' }
]

export default function ThemeSwitcher() {
  function change(t: string) {
    document.body.dataset.theme = t
  }

  return (
    <div className="theme-switcher">
      {THEMES.map((t) => (
        <button
          key={t.key}
          className="theme-btn"
          onClick={() => change(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
