<template>
    <aside class="h-full w-full bg-[#252526] border-r border-[#333] flex flex-col relative">
        <div class="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider flex justify-between items-center">
            <span>Changes ({{ totalChanges }})</span>
            <div class="flex space-x-2">
                <!-- Git Tools Button -->
                <div class="relative">
                    <i @click="toggleTools" class="fa-solid fa-toolbox cursor-pointer hover:text-white" title="Git 工具箱"></i>
                    <!-- Dropdown Menu -->
                    <div v-if="showTools" class="absolute right-0 top-6 w-40 bg-[#2d2d30] border border-[#3e3e42] rounded shadow-xl z-50">
                        <div class="py-1">
                            <div
                                v-for="tool in gitTools"
                                :key="tool.name"
                                @click="handleToolClick(tool)"
                                class="px-3 py-2 hover:bg-[#007acc] hover:text-white cursor-pointer flex items-center space-x-2 text-xs text-gray-300"
                            >
                                <i :class="tool.icon"></i>
                                <span>{{ tool.name }}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <i @click="refreshStatus" class="fa-solid fa-refresh cursor-pointer hover:text-white" :class="{ 'animate-spin': loading }" title="刷新状态"></i>
            </div>
        </div>

        <!-- 文件列表 -->
        <div class="flex-1 overflow-y-auto">
            <!-- 加载状态 -->
            <div v-if="loading && changedFiles.length === 0" class="p-4 text-center text-gray-500 text-sm">
                <i class="fa-solid fa-spinner fa-spin mr-2"></i>
                加载中...
            </div>

            <!-- 错误提示 -->
            <div v-else-if="error" class="p-4 text-center text-red-400 text-sm">
                <i class="fa-solid fa-exclamation-triangle mr-2"></i>
                {{ error }}
            </div>

            <!-- 文件列表 -->
            <div v-else-if="changedFiles.length > 0">
                <div
                    v-for="file in changedFiles"
                    :key="file.path"
                    @click="selectFile(file)"
                    @dblclick="viewFile(file)"
                    class="group flex items-center px-3 py-2 hover:bg-[#37373d] cursor-pointer border-l-2 border-transparent hover:border-blue-500"
                    :class="{ 'bg-[#37373d]': selectedFiles.has(file.path) }"
                    title="单击选择，双击查看"
                >
                    <i :class="getFileIcon(file.path)" class="w-5"></i>
                    <span class="text-sm truncate flex-1">{{ file.path }}</span>
                    <span class="text-xs mr-2" :class="getStatusColor(file.status)">{{ file.status }}</span>
                </div>
            </div>

            <!-- 无变更提示 -->
            <div v-else class="p-4 text-center text-gray-500 text-sm">
                <i class="fa-solid fa-check-circle mr-2"></i>
                没有文件变更
            </div>
        </div>

        <!-- 提交区域 -->
        <div class="p-3 border-t border-[#333] bg-[#1e1e1e]">
            <textarea
                v-model="commitMessage"
                class="w-full bg-[#3c3c3c] text-gray-200 text-sm p-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none h-20 resize-none placeholder-gray-500"
                placeholder="输入提交信息 (或让 AI 生成)..."
            ></textarea>
            <div class="flex mt-2 space-x-2">
                <button
                    @click="handleCommit"
                    :disabled="committing || !commitMessage.trim() || changedFiles.length === 0"
                    class="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <i v-if="committing" class="fa-solid fa-spinner fa-spin mr-1"></i>
                    {{ committing ? '提交中...' : 'Commit' }}
                </button>
                <!-- 魔法按钮 -->
                <button
                    @click="generateCommitMessage"
                    :disabled="aiGenerating"
                    class="w-8 bg-purple-600 hover:bg-purple-500 text-white rounded flex items-center justify-center disabled:opacity-50"
                    title="AI 生成提交信息"
                >
                    <i class="fa-solid fa-wand-magic-sparkles" :class="{ 'fa-spin': aiGenerating }"></i>
                </button>
            </div>
        </div>
    </aside>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getStatus, commitChanges, fetch as gitFetch, pull, push, stash, stashPop } from '../utils/gitApi'

const showTools = ref(false)
const loading = ref(false)
const error = ref(null)
const committing = ref(false)
const aiGenerating = ref(false)
const commitMessage = ref('')
const selectedFiles = ref(new Set())

// Git 状态数据
const gitStatus = ref({
    added: [],
    modified: [],
    deleted: [],
    untracked: [],
    missing: [],
    conflicting: []
})

// 仓库路径（这里使用当前项目路径，实际应该从配置或用户输入获取）
const repoPath = ref('E:\\github\\GitFlow')

// 计算所有变更的文件
const changedFiles = computed(() => {
    const files = []

    gitStatus.value.added.forEach(path => {
        files.push({ path, status: 'A' })
    })

    gitStatus.value.modified.forEach(path => {
        files.push({ path, status: 'M' })
    })

    gitStatus.value.deleted.forEach(path => {
        files.push({ path, status: 'D' })
    })

    gitStatus.value.untracked.forEach(path => {
        files.push({ path, status: 'U' })
    })

    return files
})

// 计算总变更数
const totalChanges = computed(() => changedFiles.value.length)

const toggleTools = () => {
    showTools.value = !showTools.value
}

// 刷新 Git 状态
const refreshStatus = async () => {
    loading.value = true
    error.value = null

    try {
        // 添加超时保护
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('请求超时，请检查后端服务是否启动')), 5000)
        })

        const status = await Promise.race([
            getStatus(repoPath.value),
            timeoutPromise
        ])

        gitStatus.value = status || { added: [], modified: [], deleted: [], untracked: [] }
    } catch (err) {
        error.value = err.message || '获取状态失败，请确保后端服务(localhost:12345)已启动'
        console.error('获取 Git 状态失败:', err)
        // 设置默认空状态，避免后续处理出错
        gitStatus.value = { added: [], modified: [], deleted: [], untracked: [] }
    } finally {
        loading.value = false
    }
}

// 选择/取消选择文件
const selectFile = (file) => {
    if (selectedFiles.value.has(file.path)) {
        selectedFiles.value.delete(file.path)
    } else {
        selectedFiles.value.add(file.path)
    }
}

// 查看文件内容（双击文件）
const viewFile = (file) => {
    // 触发全局事件，通知其他组件打开文件
    window.dispatchEvent(new CustomEvent('file-open', {
        detail: {
            path: file.path,
            repoPath: repoPath.value
        }
    }))
}

// 处理提交
const handleCommit = async () => {
    if (!commitMessage.value.trim()) {
        alert('请输入提交信息')
        return
    }

    committing.value = true
    error.value = null

    try {
        // 如果有选中的文件，只提交选中的；否则提交所有变更
        const filesToCommit = selectedFiles.value.size > 0
            ? Array.from(selectedFiles.value)
            : null

        const result = await commitChanges(repoPath.value, commitMessage.value, filesToCommit)

        // 提交成功，清空提交信息和选中的文件
        commitMessage.value = ''
        selectedFiles.value.clear()

        // 刷新状态
        await refreshStatus()

        alert(`提交成功！\n提交 ID: ${result.commit.shortHash}\n作者: ${result.commit.author}`)
    } catch (err) {
        error.value = err.message || '提交失败'
        alert('提交失败: ' + error.value)
        console.error('提交失败:', err)
    } finally {
        committing.value = false
    }
}

// AI 生成提交信息（占位符，需要集成 AI 服务）
const generateCommitMessage = async () => {
    aiGenerating.value = true

    try {
        // TODO: 调用 AI 服务生成提交信息
        // 这里先用一个简单的模拟
        await new Promise(resolve => setTimeout(resolve, 1000))

        const fileTypes = new Set()
        changedFiles.value.forEach(file => {
            const ext = file.path.split('.').pop()
            fileTypes.add(ext)
        })

        commitMessage.value = `更新 ${changedFiles.value.length} 个文件 (${Array.from(fileTypes).join(', ')})`
    } catch (err) {
        console.error('生成提交信息失败:', err)
    } finally {
        aiGenerating.value = false
    }
}

// 获取文件图标
const getFileIcon = (path) => {
    const ext = path.split('.').pop().toLowerCase()
    const iconMap = {
        'vue': 'fa-brands fa-vuejs text-green-500',
        'js': 'fa-brands fa-js text-yellow-500',
        'ts': 'fa-brands fa-js text-blue-500',
        'java': 'fa-brands fa-java text-red-500',
        'py': 'fa-brands fa-python text-blue-400',
        'md': 'fa-solid fa-file-lines text-blue-400',
        'json': 'fa-solid fa-file-code text-yellow-600',
        'xml': 'fa-solid fa-file-code text-orange-500',
        'html': 'fa-brands fa-html5 text-orange-600',
        'css': 'fa-brands fa-css3 text-blue-600',
    }
    return iconMap[ext] || 'fa-solid fa-file text-gray-400'
}

// 获取状态颜色
const getStatusColor = (status) => {
    const colorMap = {
        'A': 'text-green-500',  // Added
        'M': 'text-yellow-500', // Modified
        'D': 'text-red-500',    // Deleted
        'U': 'text-blue-500',   // Untracked
    }
    return colorMap[status] || 'text-gray-500'
}

// Git 工具箱处理函数
const handleToolClick = async (tool) => {
    showTools.value = false
    loading.value = true
    error.value = null

    try {
        let result
        switch (tool.action) {
            case 'fetch':
                result = await gitFetch(repoPath.value)
                alert('Fetch 成功！\n' + result.message)
                break
            case 'pull':
                result = await pull(repoPath.value)
                alert('Pull 成功！\n' + result.message)
                await refreshStatus()
                break
            case 'push':
                result = await push(repoPath.value)
                alert('Push 成功！\n' + result.message)
                break
            case 'stash':
                result = await stash(repoPath.value)
                alert('Stash 成功！\n' + result.message)
                await refreshStatus()
                break
            case 'stash-pop':
                result = await stashPop(repoPath.value)
                alert('Stash Pop 成功！\n' + result.message)
                await refreshStatus()
                break
            default:
                alert('功能开发中...')
        }
    } catch (err) {
        error.value = err.message || '操作失败'
        alert('操作失败: ' + error.value)
        console.error('Git 工具操作失败:', err)
    } finally {
        loading.value = false
    }
}

const gitTools = [
    { name: 'Git Fetch', icon: 'fa-solid fa-cloud-arrow-down', action: 'fetch' },
    { name: 'Git Pull', icon: 'fa-solid fa-download', action: 'pull' },
    { name: 'Git Push', icon: 'fa-solid fa-upload', action: 'push' },
    { name: 'Stash', icon: 'fa-solid fa-box-archive', action: 'stash' },
    { name: 'Stash Pop', icon: 'fa-solid fa-box-open', action: 'stash-pop' },
]

// 监听仓库切换事件
const handleRepoChange = (event) => {
    repoPath.value = event.detail
    refreshStatus()
}

// 监听分支切换事件
const handleBranchChange = () => {
    refreshStatus()
}

// 组件挂载时加载状态
onMounted(() => {
    // refreshStatus()  // 暂时禁用自动加载，避免后端未启动时崩溃
    console.log('Sidebar mounted, skipping auto-refresh')
    window.addEventListener('repo-changed', handleRepoChange)
    window.addEventListener('branch-changed', handleBranchChange)
})

// 组件卸载时移除监听
onUnmounted(() => {
    window.removeEventListener('repo-changed', handleRepoChange)
    window.removeEventListener('branch-changed', handleBranchChange)
})
</script>
