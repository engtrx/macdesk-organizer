import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

export function setFolderIcon(folderPath: string, iconPath: string): boolean {
  try {
    const ini = `[.ShellClassInfo]\r\nIconResource=${iconPath},0\r\n`
    const iniPath = path.join(folderPath, 'desktop.ini')
    fs.writeFileSync(iniPath, ini, 'utf8')
    execSync(`attrib +s +h "${iniPath}"`)
    execSync(`attrib +s "${folderPath}"`)
    return true
  } catch (e) {
    console.error('setFolderIcon failed:', e)
    return false
  }
}
