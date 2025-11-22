const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

let win = null

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        frame: false,
        backgroundColor: '#1e1e1e',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            // 增加渲染进程的内存限制到 8GB
            additionalArguments: ['--js-flags=--max-old-space-size=8192']
        },
    })

    // 开发模式：加载 Vite 开发服务器
    if (process.env.VITE_DEV_SERVER_URL) {
        win.loadURL(process.env.VITE_DEV_SERVER_URL)
        win.webContents.openDevTools()
    } else {
        // 生产模式：加载构建后的文件
        win.loadFile(path.join(__dirname, 'dist/index.html'))
    }

    // 窗口控制
    ipcMain.on('window-min', () => win.minimize())
    ipcMain.on('window-max', () => {
        if (win.isMaximized()) {
            win.unmaximize()
        } else {
            win.maximize()
        }
    })
    ipcMain.on('window-close', () => win.close())
}

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})

app.whenReady().then(createWindow)
