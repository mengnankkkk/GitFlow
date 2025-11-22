<template>
    <main class="h-full w-full flex flex-col bg-[#1e1e1e] relative">
        <!-- 顶部 Tab -->
        <div class="flex bg-[#252526] h-9 border-b border-[#333]">
            <div class="px-4 py-2 bg-[#1e1e1e] text-sm text-white border-t-2 border-blue-500 flex items-center space-x-2">
                <i class="fa-solid fa-code-commit text-gray-400"></i>
                <span>Git Graph</span>
            </div>
            <div class="px-4 py-2 hover:bg-[#2d2d2d] cursor-pointer text-sm text-gray-500 flex items-center space-x-2">
                <i class="fa-brands fa-java"></i>
                <span>GitService.java (Diff)</span>
                <i class="fa-solid fa-times hover:text-white ml-2"></i>
            </div>
        </div>

        <!-- Git Graph 展示区 -->
        <div class="flex-1 overflow-auto p-6 relative" v-if="!fileContent">
            <!-- 加载状态 -->
            <div v-if="loading" class="flex items-center justify-center h-full">
                <div class="text-center text-gray-500">
                    <i class="fa-solid fa-spinner fa-spin text-3xl mb-2"></i>
                    <p class="text-sm">加载提交历史...</p>
                </div>
            </div>

            <!-- 错误提示 -->
            <div v-else-if="error" class="flex items-center justify-center h-full">
                <div class="text-center text-red-400">
                    <i class="fa-solid fa-exclamation-triangle text-3xl mb-2"></i>
                    <p class="text-sm">{{ error }}</p>
                    <button @click="loadCommits" class="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm">
                        重试
                    </button>
                </div>
            </div>

            <!-- 提交历史列表 -->
            <div v-else-if="commits.length > 0" class="relative pl-4 border-l border-gray-700 ml-6 space-y-8">
                <div v-for="(commit, index) in commits" :key="commit.hash" class="relative">
                    <!-- 提交节点 -->
                    <div class="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#1e1e1e] ring-2 ring-blue-500/30 z-10"></div>

                    <!-- 提交信息卡片 -->
                    <div
                        class="bg-[#2d2d30] p-3 rounded border border-[#3e3e42] hover:border-blue-500 transition-colors cursor-pointer max-w-2xl"
                        @click="selectCommit(commit)"
                    >
                        <div class="flex justify-between items-start">
                            <span class="text-sm font-bold text-gray-200">{{ commit.message }}</span>
                            <span class="text-xs text-gray-500 font-mono">{{ commit.shortHash }}</span>
                        </div>
                        <div class="mt-1 text-xs text-gray-400 flex items-center space-x-2">
                            <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${commit.author}`" class="w-4 h-4 rounded-full">
                            <span>{{ commit.author }}</span>
                            <span>•</span>
                            <span>{{ formatDate(commit.timestamp) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 无提交记录 -->
            <div v-else class="flex items-center justify-center h-full">
                <div class="text-center text-gray-500">
                    <i class="fa-solid fa-code-commit text-3xl mb-2"></i>
                    <p class="text-sm">暂无提交记录</p>
                </div>
            </div>

            <!-- 浮动提示 -->
            <div v-if="!loading && !error" class="absolute bottom-4 left-4 bg-blue-900/30 border border-blue-500/50 text-blue-200 px-4 py-2 rounded text-sm">
                <i class="fa-solid fa-info-circle mr-2"></i>
                显示最近 {{ commits.length }} 条提交
                <button @click="loadMoreCommits" class="ml-2 underline hover:text-white">
                    加载更多
                </button>
            </div>
        </div>

        <!-- 文件查看器 -->
        <div v-else class="flex-1 overflow-auto p-6 bg-[#1e1e1e]">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2 text-gray-300">
                    <i class="fa-solid fa-file-code"></i>
                    <span class="text-sm font-mono">{{ currentFile }}</span>
                </div>
                <button
                    @click="closeFile"
                    class="px-3 py-1 bg-[#3c3c3c] hover:bg-[#444] text-white text-xs rounded"
                >
                    关闭
                </button>
            </div>
            <pre class="bg-[#1e1e1e] text-gray-300 text-sm font-mono p-4 rounded border border-[#333] overflow-auto"><code>{{ fileContent }}</code></pre>
        </div>
    </main>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getCommitLog, getFileContent } from '../utils/gitApi'

const loading = ref(false)
const error = ref(null)
const commits = ref([])
const limit = ref(50)

// 仓库路径（这里使用当前项目路径，实际应该从配置或用户输入获取）
const repoPath = ref('E:\\github\\GitFlow')

// 文件查看
const fileContent = ref(null)
const currentFile = ref('')

// 加载提交历史
const loadCommits = async () => {
    loading.value = true
    error.value = null

    try {
        // 添加超时保护，防止长时间等待
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('请求超时，请检查后端服务是否启动')), 5000)
        })

        const result = await Promise.race([
            getCommitLog(repoPath.value, limit.value),
            timeoutPromise
        ])

        commits.value = result.commits || []
    } catch (err) {
        error.value = err.message || '加载提交历史失败，请确保后端服务(localhost:12345)已启动'
        console.error('加载提交历史失败:', err)
        // 设置空数组，避免后续处理出错
        commits.value = []
    } finally {
        loading.value = false
    }
}

// 加载更多提交
const loadMoreCommits = async () => {
    limit.value += 50
    await loadCommits()
}

// 选择提交（可以用于显示详情或 diff）
const selectCommit = (commit) => {
    console.log('选中提交:', commit)
    // TODO: 显示提交详情或 diff
}

// 格式化日期
const formatDate = (timestamp) => {
    const now = Date.now()
    const diff = now - timestamp
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) {
        return `${days} 天前`
    } else if (hours > 0) {
        return `${hours} 小时前`
    } else if (minutes > 0) {
        return `${minutes} 分钟前`
    } else {
        return '刚刚'
    }
}

// 打开文件
const openFile = async (event) => {
    const { path, repoPath: repo } = event.detail
    currentFile.value = path
    loading.value = true

    try {
        const result = await getFileContent(repo, path)
        fileContent.value = result.content
    } catch (err) {
        alert('读取文件失败: ' + err.message)
        console.error('读取文件失败:', err)
        fileContent.value = null
    } finally {
        loading.value = false
    }
}

// 关闭文件
const closeFile = () => {
    fileContent.value = null
    currentFile.value = ''
}

// 监听仓库切换事件
const handleRepoChange = (event) => {
    repoPath.value = event.detail
    closeFile()
    loadCommits()
}

// 监听分支切换事件
const handleBranchChange = () => {
    closeFile()
    loadCommits()
}

// 组件挂载时加载提交历史
onMounted(() => {
    // loadCommits()  // 暂时禁用自动加载，避免后端未启动时崩溃
    console.log('GitGraph mounted, skipping auto-load commits')
    window.addEventListener('repo-changed', handleRepoChange)
    window.addEventListener('branch-changed', handleBranchChange)
    window.addEventListener('file-open', openFile)
})

// 组件卸载时移除监听
onUnmounted(() => {
    window.removeEventListener('repo-changed', handleRepoChange)
    window.removeEventListener('branch-changed', handleBranchChange)
    window.removeEventListener('file-open', openFile)
})
</script>
