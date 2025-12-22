import { app, BrowserWindow, ipcMain } from 'electron'
import { createWindow } from './window'
import {ref} from 'vue'
app.whenReady().then(() => {
  createWindow({
    width:400,
    height:700,
    autoHideMenuBar: true,
    name:'mainWindow'
  },'/')
  ipcMain.on('open-new-window',(event,options,targetRoute)=>{
    console.log('options',options)
     createWindow(options,targetRoute)
  })
 
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
