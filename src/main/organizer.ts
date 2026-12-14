import fs from 'fs'
import path from 'path'
import os from 'os'

export const CATEGORIES: Record<string, string[]> = {
  Documents: ['.pdf', '.docx', '.doc', '.txt', '.xlsx', '.xls', '.pptx', '.csv'],
  Images: ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.bmp'],
  Videos: ['.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv'],
  Music: ['.mp3', '.wav', '.flac', '.m4a', '.ogg'],
  Archives: ['.zip', '.rar', '.7z', '.tar', '.gz'],
  Programs: ['.exe', '.msi', '.bat', '.lnk']
}

export function getDesktopPath(): string {
  return path.join(os.homedir(), 'Desktop')
}

export function getCategorizedFiles(): Record<string, string[]> {
  const desktop = getDesktopPath()
  const result: Record<string, string[]> = {}
  if (!fs.existsSync(desktop)) return result

  for (const entry of fs.readdirSync(desktop, { withFileTypes: true })) {
    if (entry.isDirectory() && Object.keys(CATEGORIES).includes(entry.name)) continue
    const ext = path.extname(entry.name).toLowerCase()
    const cat =
      Object.entries(CATEGORIES).find(([, exts]) => exts.includes(ext))?.[0] ??
      'Other'
    ;(result[cat] ??= []).push(entry.name)
  }
  return result
}

export function organizeDesktop(): { moved: number; skipped: number } {
  const desktop = getDesktopPath()
  const files = getCategorizedFiles()
  let moved = 0
  let skipped = 0

  for (const [category, list] of Object.entries(files)) {
    if (category === 'Other' || category === 'Programs') {
      skipped += list.length
      continue
    }
    const targetDir = path.join(desktop, category)
    fs.mkdirSync(targetDir, { recursive: true })
    for (const file of list) {
      try {
        fs.renameSync(path.join(desktop, file), path.join(targetDir, file))
        moved++
      } catch {
        skipped++
      }
    }
  }
  return { moved, skipped }
        }
