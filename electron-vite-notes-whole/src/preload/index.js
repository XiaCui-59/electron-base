import { contextBridge,ipcRenderer } from 'electron'
contextBridge.exposeInMainWorld('noteApi',{
    openEditNote:(options,targetRoute)=>ipcRenderer.send('open-new-window',options,targetRoute),
    closeMainWindow:()=>ipcRenderer.send('close-window')
})