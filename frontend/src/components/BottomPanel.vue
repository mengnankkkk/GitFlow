<template>
    <div class="h-full w-full bg-[#1e1e1e] border-t border-[#333] flex flex-col">
        <!-- Tabs -->
        <div class="flex items-center bg-[#252526] h-9 border-b border-[#333] px-4 space-x-6">
            <div 
                v-for="tab in tabs" 
                :key="tab.id"
                @click="activeTab = tab.id"
                class="h-full flex items-center text-xs cursor-pointer border-b-2 px-1 transition-colors"
                :class="activeTab === tab.id ? 'text-white border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-300'"
            >
                {{ tab.name }}
                <span v-if="tab.count" class="ml-1 bg-[#333] text-gray-300 px-1.5 rounded-full text-[10px]">{{ tab.count }}</span>
            </div>
            <div class="flex-1"></div>
            <div class="flex items-center space-x-3 text-gray-500">
                <i class="fa-solid fa-plus hover:text-white cursor-pointer"></i>
                <i class="fa-solid fa-trash hover:text-white cursor-pointer"></i>
                <i class="fa-solid fa-chevron-down hover:text-white cursor-pointer" @click="$emit('close')"></i>
            </div>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-auto p-2 font-mono text-sm">
            <!-- PROBLEMS -->
            <div v-if="activeTab === 'problems'" class="space-y-1">
                <div class="flex items-center text-yellow-500 hover:bg-[#2a2d2e] p-1 cursor-pointer">
                    <i class="fa-solid fa-triangle-exclamation mr-2"></i>
                    <span class="text-gray-400">[Vue warn]: Invalid prop: type check failed for prop "data".</span>
                    <span class="ml-auto text-gray-600 text-xs">src/components/GitGraph.vue:15:23</span>
                </div>
            </div>

            <!-- OUTPUT -->
            <div v-if="activeTab === 'output'" class="text-gray-300 p-2">
                <div class="text-gray-500 mb-2">[Log] Spring AI Backend Connected.</div>
                <div>> Fetching origin...</div>
                <div>> From https://github.com/user/repo</div>
                <div>>  * [new branch]      feature/ai-integration -> origin/feature/ai-integration</div>
                <div class="text-green-500">> Success.</div>
            </div>

            <!-- TERMINAL -->
            <div v-if="activeTab === 'terminal'" class="text-gray-300 p-2">
                <div class="flex items-center">
                    <span class="text-green-500 mr-2">➜</span>
                    <span class="text-blue-400 mr-2">frontend</span>
                    <span class="text-yellow-500 mr-2">git:(feature/ai-integration)</span>
                    <span>npm run dev</span>
                </div>
                <div class="text-gray-400 mt-1">
                    VITE v5.2.0  ready in 350 ms
                    <br>
                    ➜  Local:   http://localhost:5173/
                </div>
                <div class="flex items-center mt-1">
                    <span class="text-green-500 mr-2">➜</span>
                    <span class="text-blue-400 mr-2">frontend</span>
                    <span class="text-yellow-500 mr-2">git:(feature/ai-integration)</span>
                    <span class="animate-pulse">_</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('terminal')

const tabs = [
    { id: 'problems', name: 'PROBLEMS', count: 1 },
    { id: 'output', name: 'OUTPUT' },
    { id: 'debug', name: 'DEBUG CONSOLE' },
    { id: 'terminal', name: 'TERMINAL' },
]

defineEmits(['close'])
</script>
