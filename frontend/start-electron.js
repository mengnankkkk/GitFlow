import { spawn } from 'child_process'
import { createServer } from 'vite'
import electron from 'electron'

const startVite = async () => {
  const server = await createServer({
    configFile: './vite.config.js',
  })
  await server.listen()

  const { port } = server.config.server
  process.env.VITE_DEV_SERVER_URL = `http://localhost:${port}`

  console.log(`Vite server started on http://localhost:${port}`)
  return server
}

const startElectron = () => {
  const electronProcess = spawn(electron, ['.'], {
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_OPTIONS: '--max-old-space-size=4096'
    }
  })

  electronProcess.on('close', () => {
    process.exit()
  })

  return electronProcess
}

;(async () => {
  try {
    await startVite()
    startElectron()
  } catch (e) {
    console.error(e)
    process.exit(1)
  }
})()
