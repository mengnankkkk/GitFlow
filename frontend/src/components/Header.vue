<template>
    <header class="h-12 bg-[#252526] border-b border-[#333] flex items-center px-4 justify-between shrink-0" style="-webkit-app-region: drag">
        <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-2 text-blue-400 font-bold text-lg">
                <i class="fa-solid fa-code-branch"></i>
                <span>Git-Flow AI</span>
            </div>
            <!-- 仓库选择器 -->
            <div class="relative">
                <div
                    @click="showRepoSelector = !showRepoSelector"
                    class="bg-[#3c3c3c] px-3 py-1 rounded text-sm text-white flex items-center space-x-2 cursor-pointer hover:bg-[#444]"
                    style="-webkit-app-region: no-drag"
                >
                    <i class="fa-solid fa-folder"></i>
                    <span>{{ getRepoName(currentRepo) }}</span>
                    <i class="fa-solid fa-chevron-down text-xs text-gray-500"></i>
                </div>
                <!-- 仓库选择下拉菜单 -->
                <div v-if="showRepoSelector" class="absolute left-0 top-10 w-64 bg-[#2d2d30] border border-[#3e3e42] rounded shadow-xl z-50">
                    <div class="p-2">
                        <input
                            v-model="newRepoPath"
                            @keyup.enter="addRepo"
                            type="text"
                            placeholder="输入仓库路径..."
                            class="w-full bg-[#3c3c3c] text-gray-200 text-xs p-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                        />
                        <button
                            @click="addRepo"
                            class="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white text-xs py-1 rounded"
                        >
                            添加仓库
                        </button>
                    </div>
                    <div class="border-t border-[#3e3e42]"></div>
                    <div class="max-h-48 overflow-y-auto">
                        <div
                            v-for="repo in recentRepos"
                            :key="repo"
                            @click="switchRepo(repo)"
                            class="px-3 py-2 hover:bg-[#007acc] hover:text-white cursor-pointer text-xs text-gray-300 flex items-center space-x-2"
                            :class="{ 'bg-[#007acc] text-white': repo === currentRepo }"
                        >
                            <i class="fa-solid fa-folder"></i>
                            <span class="truncate">{{ getRepoName(repo) }}</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- 当前分支 -->
            <div class="relative">
                <div
                    @click="showBranchSelector = !showBranchSelector"
                    class="text-sm text-gray-400 flex items-center space-x-1 cursor-pointer hover:text-white"
                    style="-webkit-app-region: no-drag"
                >
                    <i class="fa-solid fa-code-branch"></i>
                    <span>分支: </span>
                    <span class="text-green-400 font-mono">{{ currentBranch || '加载中...' }}</span>
                    <i class="fa-solid fa-chevron-down text-xs"></i>
                </div>
                <!-- 分支选择下拉菜单 -->
                <div v-if="showBranchSelector" class="absolute left-0 top-8 w-56 bg-[#2d2d30] border border-[#3e3e42] rounded shadow-xl z-50">
                    <div class="p-2">
                        <input
                            v-model="branchSearchQuery"
                            type="text"
                            placeholder="搜索分支..."
                            class="w-full bg-[#3c3c3c] text-gray-200 text-xs p-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                        />
                    </div>
                    <div class="border-t border-[#3e3e42]"></div>
                    <div class="max-h-64 overflow-y-auto">
                        <div
                            v-for="branch in filteredBranches"
                            :key="branch"
                            @click="switchBranch(branch)"
                            class="px-3 py-2 hover:bg-[#007acc] hover:text-white cursor-pointer text-xs text-gray-300 flex items-center justify-between"
                            :class="{ 'bg-[#007acc] text-white': branch === currentBranch }"
                        >
                            <div class="flex items-center space-x-2">
                                <i class="fa-solid fa-code-branch"></i>
                                <span>{{ branch }}</span>
                            </div>
                            <i v-if="branch === currentBranch" class="fa-solid fa-check text-green-400"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex items-center space-x-3" style="-webkit-app-region: no-drag">
            <button
                @click="handleFetch"
                :disabled="fetching"
                class="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded flex items-center space-x-1 disabled:opacity-50"
            >
                <i class="fa-solid fa-cloud-arrow-down" :class="{ 'fa-spin': fetching }"></i>
                <span>{{ fetching ? 'Fetching...' : 'Fetch' }}</span>
            </button>
            <button class="px-3 py-1 bg-[#3c3c3c] hover:bg-[#444] text-white text-xs rounded flex items-center space-x-1">
                <i class="fa-solid fa-gear"></i>
            </button>

            <!-- Window Controls -->
            <div class="h-6 w-px bg-[#333] mx-2"></div>
            <div class="flex items-center space-x-2">
                <button @click="minimize" class="w-8 h-8 hover:bg-[#3c3c3c] rounded flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <button @click="maximize" class="w-8 h-8 hover:bg-[#3c3c3c] rounded flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                    <i class="fa-regular fa-square"></i>
                </button>
                <button @click="closeApp" class="w-8 h-8 hover:bg-red-600 rounded flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </div>
    </header>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { listBranches, checkoutBranch, fetch as gitFetch } from '../utils/gitApi'

// 窗口控制
const { ipcRenderer } = window.require ? window.require('electron') : { ipcRenderer: null }

const minimize = () => {
    if (ipcRenderer) ipcRenderer.send('window-min')
}
const maximize = () => {
    if (ipcRenderer) ipcRenderer.send('window-max')
}
const closeApp = () => {
    if (ipcRenderer) ipcRenderer.send('window-close')
}

// 仓库管理
const currentRepo = ref('E:\\github\\GitFlow')
const recentRepos = ref(['E:\\github\\GitFlow'])
const showRepoSelector = ref(false)
const newRepoPath = ref('')

const getRepoName = (path) => {
    if (!path) return '未选择仓库'
    const parts = path.split(/[/\\]/)
    return parts[parts.length - 1] || path
}

const addRepo = () => {
    if (newRepoPath.value && !recentRepos.value.includes(newRepoPath.value)) {
        recentRepos.value.push(newRepoPath.value)
        switchRepo(newRepoPath.value)
    }
    newRepoPath.value = ''
}

const switchRepo = (repo) => {
    currentRepo.value = repo
    showRepoSelector.value = false
    loadBranches()
    // 触发全局事件，通知其他组件仓库已切换
    window.dispatchEvent(new CustomEvent('repo-changed', { detail: repo }))
}

// 分支管理
const branches = ref([])
const currentBranch = ref('')
const showBranchSelector = ref(false)
const branchSearchQuery = ref('')
const fetching = ref(false)

const filteredBranches = computed(() => {
    if (!branchSearchQuery.value) return branches.value
    return branches.value.filter(branch =>
        branch.toLowerCase().includes(branchSearchQuery.value.toLowerCase())
    )
})

const loadBranches = async () => {
    try {
        // 添加超时保护
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('请求超时，请检查后端服务是否启动')), 5000)
        })

        const result = await Promise.race([
            listBranches(currentRepo.value),
            timeoutPromise
        ])

        branches.value = result.branches || []
        currentBranch.value = result.currentBranch || 'main'
    } catch (err) {
        console.error('加载分支失败:', err)
        // 设置默认值，避免后续处理出错
        branches.value = ['main']
        currentBranch.value = 'main'
    }
}

const switchBranch = async (branch) => {
    if (branch === currentBranch.value) {
        showBranchSelector.value = false
        return
    }

    try {
        await checkoutBranch(currentRepo.value, branch)
        currentBranch.value = branch
        showBranchSelector.value = false
        alert(`已切换到分支: ${branch}`)
        // 触发全局事件，通知其他组件分支已切换
        window.dispatchEvent(new CustomEvent('branch-changed', { detail: branch }))
    } catch (err) {
        alert('切换分支失败: ' + err.message)
        console.error('切换分支失败:', err)
    }
}

const handleFetch = async () => {
    fetching.value = true
    try {
        await gitFetch(currentRepo.value)
        await loadBranches()
        alert('Fetch 成功！')
    } catch (err) {
        alert('Fetch 失败: ' + err.message)
        console.error('Fetch 失败:', err)
    } finally {
        fetching.value = false
    }
}

// 组件挂载时加载分支
onMounted(() => {
    // loadBranches()  // 暂时禁用自动加载，避免后端未启动时崩溃
    console.log('Header mounted, skipping auto-load branches')
})
</script>
