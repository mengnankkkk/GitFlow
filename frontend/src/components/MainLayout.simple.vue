<template>
    <div class="bg-[#1e1e1e] text-gray-300 font-sans h-screen flex flex-col overflow-hidden select-none">
        <Header />
        <div class="flex-1 flex overflow-hidden">
            <!-- 简化版布局 - 不使用 splitpanes -->
            <div class="w-1/5 border-r border-[#333]">
                <Sidebar />
            </div>
            <div class="flex-1">
                <GitGraph />
            </div>
            <div class="w-1/4 border-l border-[#333]">
                <ChatPanel />
            </div>
        </div>
        <Footer @togglePanel="() => {}" />
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import GitGraph from './GitGraph.vue'
import ChatPanel from './ChatPanel.vue'
import Footer from './Footer.vue'

onMounted(() => {
    console.log('MainLayout mounted')
})
</script>
</template>
