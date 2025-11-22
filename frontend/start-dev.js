import { spawn } from 'child_process'
import { createServer } from 'vite'

let viteServer = null
let electronProcess = null

async function startDev() {
    try {
        // 启动 Vite 服务器
        console.log('🚀 启动 Vite 开发服务器...')
        viteServer = await createServer({
            configFile: './vite.config.js',
            server: {
                port: 5173
            }
        })

        await viteServer.listen()
        console.log('✅ Vite 服务器已启动: http://localhost:5173')

        // 启动 Electron
        console.log('🚀 启动 Electron 应用...')
        electronProcess = spawn('electron', ['electron-main.cjs'], {
            stdio: 'inherit',
            env: {
                ...process.env,
                VITE_DEV_SERVER_URL: 'http://localhost:5173',
                NODE_OPTIONS: '--max-old-space-size=8192'  // 增加到 8GB
            },
            shell: true
        })

        electronProcess.on('close', () => {
            console.log('Electron 已关闭')
            cleanup()
        })

    } catch (error) {
        console.error('启动失败:', error)
        cleanup()
    }
}

function cleanup() {
    if (viteServer) {
        viteServer.close()
    }
    if (electronProcess) {
        electronProcess.kill()
    }
    process.exit()
}

process.on('SIGINT', cleanup)
process.on('SIGTERM', cleanup)

startDev()
