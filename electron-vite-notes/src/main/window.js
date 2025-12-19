import { app, BrowserWindow, ipcMain, Menu, Tray } from "electron";
import { join } from 'path'
import { is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
// 获取环境变量
export const createWindow = (config,targetRoute)=>{
  console.log('config')
    let win = new BrowserWindow({
        ...config,
        show:false,
        ...(process.platform === 'linux' ? { icon } : {}),
        webPreferences: {
            preload: join(__dirname, '../preload/index.js'),
            sandbox: false
        }
    })
    // win.webContents.openDevTools()//打开调试工具
    //在此事件后显示窗口将没有视觉闪烁
  win.once('ready-to-show', () => {
    win.show()
  })
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL']+'/#'+targetRoute)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html',{
      hash:targetRoute
    }))
  }
}