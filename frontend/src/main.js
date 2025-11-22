import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)

// 错误处理器 - 只记录日志，不修改DOM（避免无限循环）
app.config.errorHandler = (err, instance, info) => {
    console.error('Vue Error:', err)
    console.error('Error Info:', info)
    console.error('Component:', instance)
    // 不要修改document.body.innerHTML，这会导致Vue应用被销毁并触发无限循环
}

window.onerror = (message, source, lineno, colno, error) => {
    console.error('Global Error:', {
        message,
        source,
        lineno,
        colno,
        error
    })
    // 不要修改document.body.innerHTML
    return false
}

app.mount('#app')
