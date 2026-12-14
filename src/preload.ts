import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  categorize: () => ipcRenderer.invoke('desktop:categorize'),
  organize: () => ipcRenderer.invoke('desktop:organize'),
  desktopPath: () => ipcRenderer.invoke('desktop:path'),
  openPath: (p: string) => ipcRenderer.invoke('desktop:open', p),
  setFolderIcon: (folder: string, icon: string) =>
    ipcRenderer.invoke('folder:setIcon', folder, icon)
})
