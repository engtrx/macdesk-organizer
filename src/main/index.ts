import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'path'
import { getCategorizedFiles, organizeDesktop, getDesktopPath } from './organizer'
import { setFolderIcon } from './icons'

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 720,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  createWindow()

  ipcMain.handle('desktop:categorize', () => getCategorizedFiles())
  ipcMain.handle('desktop:organize', () => organizeDesktop())
  ipcMain.handle('desktop:path', () => getDesktopPath())
  ipcMain.handle('desktop:open', (_e, p: string) => shell.openPath(p))
  ipcMain.handle('folder:setIcon', (_e, folder: string, icon: string) =>
    setFolderIcon(folder, icon)
  )

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
