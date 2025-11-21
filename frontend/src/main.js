import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.config.errorHandler = (err, instance, info) => {
    console.error('Vue Error:', err)
    document.body.innerHTML = `<div style="color: red; padding: 20px;">
        <h1>Vue Error</h1>
        <pre>${err.stack}</pre>
    </div>`
}

window.onerror = (message, source, lineno, colno, error) => {
    console.error('Global Error:', error)
    document.body.innerHTML = `<div style="color: red; padding: 20px;">
        <h1>Global Error</h1>
        <p>${message}</p>
        <pre>${error?.stack}</pre>
    </div>`
}

app.mount('#app')
