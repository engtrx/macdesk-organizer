import { useEffect, useState } from 'react'
import CategoryPanel from './components/CategoryPanel'
import ThemeSwitcher from './components/ThemeSwitcher'

declare global {
  interface Window {
    api: {
      categorize: () => Promise<Record<string, string[]>>
      organize: () => Promise<{ moved: number; skipped: number }>
      desktopPath: () => Promise<string>
      openPath: (p: string) => Promise<string>
      setFolderIcon: (folder: string, icon: string) => Promise<boolean>
    }
  }
}

const LABELS: Record<string, string> = {
  Documents: '📄 مستندات',
  Images: '🖼️ صور',
  Videos: '🎬 فيديوهات',
  Music: '🎵 صوتيات',
  Archives: '📦 مضغوطات',
  Programs: '⚙️ برامج',
  Other: '📁 أخرى'
}

export default function App() {
  const [files, setFiles] = useState<Record<string, string[]>>({})
  const [status, setStatus] = useState('')
  const [desktop, setDesktop] = useState('')

  useEffect(() => {
    refresh()
    window.api.desktopPath().then(setDesktop)
  }, [])

  async function refresh() {
    setFiles(await window.api.categorize())
  }

  async function handleOrganize() {
    setStatus('جاري التنظيم...')
    const res = await window.api.organize()
    setStatus(`تم نقل ${res.moved} ملف، تم تجاهل ${res.skipped}`)
    await refresh()
  }

  return (
    <div className="mac-app">
      <header className="mac-titlebar">
        <div className="traffic-lights">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <h1>MacDesk Organizer</h1>
        <ThemeSwitcher />
      </header>

      <main className="mac-content">
        <div className="toolbar">
          <small>سطح المكتب: {desktop}</small>
          <button className="mac-button primary" onClick={handleOrganize}>
            ✨ تنظيم تلقائي
          </button>
        </div>
        {status && <div className="status">{status}</div>}

        <div className="grid">
          {Object.entries(files).map(([cat, list]) => (
            <CategoryPanel
              key={cat}
              name={LABELS[cat] ?? cat}
              files={list}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
