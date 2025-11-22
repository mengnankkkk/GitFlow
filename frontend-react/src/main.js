const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// 声明主窗口变量
let mainWindow;

const createWindow = () => {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 600,
        frame: false, // 无边框窗口，自定义标题栏
        backgroundColor: '#1e1e1e',
        webPreferences: {
            preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
            contextIsolation: true,
            nodeIntegration: false,
        },
    });

    // 加载应用
    mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

    // 开发环境下打开开发者工具
    if (process.env.NODE_ENV === 'development') {
        mainWindow.webContents.openDevTools();
    }
};

// 应用准备就绪时创建窗口
app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// 所有窗口关闭时退出应用（macOS 除外）
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// ========== IPC 处理器 ==========

// 窗口控制
ipcMain.on('window-minimize', () => {
    mainWindow?.minimize();
});

ipcMain.on('window-maximize', () => {
    if (mainWindow?.isMaximized()) {
        mainWindow.unmaximize();
    } else {
        mainWindow?.maximize();
    }
});

ipcMain.on('window-close', () => {
    mainWindow?.close();
});

// Git 操作（转发到后端 API）
ipcMain.handle('git-operation', async (event, operation, params) => {
    // 这里可以直接调用后端 API 或者让渲染进程处理
    console.log('Git operation:', operation, params);
    return { success: true, data: null };
});

// AI 聊天（转发到后端 API）
ipcMain.handle('ai-chat', async (event, message) => {
    console.log('AI chat message:', message);
    return { success: true, response: 'AI 响应' };
});
