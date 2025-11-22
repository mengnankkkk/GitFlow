const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
    // 窗口控制
    minimizeWindow: () => ipcRenderer.send('window-minimize'),
    maximizeWindow: () => ipcRenderer.send('window-maximize'),
    closeWindow: () => ipcRenderer.send('window-close'),

    // Git 操作
    gitOperation: (operation, params) => ipcRenderer.invoke('git-operation', operation, params),

    // AI 聊天
    sendAIMessage: (message) => ipcRenderer.invoke('ai-chat', message),
});
