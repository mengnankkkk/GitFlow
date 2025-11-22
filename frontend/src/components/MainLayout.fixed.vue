<template>
    <div class="bg-[#1e1e1e] text-gray-300 font-sans h-screen flex flex-col overflow-hidden select-none">
        <Header />
        <div class="flex-1 flex overflow-hidden relative">
            <!-- 使用 CSS Grid 替代 splitpanes -->
            <div class="grid-layout">
                <!-- Sidebar -->
                <div class="sidebar-area">
                    <Sidebar />
                </div>

                <!-- Main Content -->
                <div class="main-area">
                    <GitGraph />
                </div>

                <!-- Chat Panel -->
                <div class="chat-area">
                    <ChatPanel />
                </div>
            </div>
        </div>
        <Footer @togglePanel="isBottomPanelOpen = !isBottomPanelOpen" />

        <!-- Bottom Panel (可选) -->
        <div v-if="isBottomPanelOpen" class="bottom-panel">
            <BottomPanel @close="isBottomPanelOpen = false" />
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import GitGraph from './GitGraph.vue'
import ChatPanel from './ChatPanel.vue'
import Footer from './Footer.vue'
import BottomPanel from './BottomPanel.vue'

const isBottomPanelOpen = ref(false)

onMounted(() => {
    console.log('MainLayout mounted')
})
</script>

<style scoped>
.grid-layout {
    display: grid;
    grid-template-columns: 20% 1fr 25%;
    width: 100%;
    height: 100%;
    overflow: hidden;
}

.sidebar-area {
    border-right: 1px solid #333;
    overflow: hidden;
}

.main-area {
    overflow: hidden;
}

.chat-area {
    border-left: 1px solid #333;
    overflow: hidden;
}

.bottom-panel {
    height: 30vh;
    border-top: 1px solid #333;
}
</style>
