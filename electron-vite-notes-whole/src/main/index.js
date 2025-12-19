import { app, BrowserWindow, ipcMain } from 'electron'
import { createWindow } from './window'
// function createWindow() {
//   const mainWindow = new BrowserWindow({
//     width: 900,
//     height: 670,
//     show: false,
//     autoHideMenuBar: true,
//     ...(process.platform === 'linux' ? { icon } : {}),
//     webPreferences: {
//       preload: join(__dirname, '../preload/index.js'),
//       sandbox: false
//     }
//   })
//   mainWindow.once('ready-to-show', () => {
//   mainWindow.show()
// })
//   if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
//     mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
//   } else {
//     mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
//   }

// }
app.whenReady().then(() => {
  createWindow({
    width:400,
    height:700,
    autoHideMenuBar: true,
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
