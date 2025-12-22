import { contextBridge,ipcRenderer } from 'electron'
contextBridge.exposeInMainWorld('noteApi',{
    openNewWindow:(options,targetRoute)=>ipcRenderer.send('open-new-window',options,targetRoute),
    closeWindow:(name)=>ipcRenderer.send('close-window',name)
})