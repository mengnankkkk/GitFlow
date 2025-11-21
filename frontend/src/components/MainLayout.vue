<template>
    <div class="bg-[#1e1e1e] text-gray-300 font-sans h-screen flex flex-col overflow-hidden select-none">
        <Header />
        <div class="flex-1 flex overflow-hidden relative">
            <!-- Vertical Split: Top (Main) / Bottom (Panel) -->
            <splitpanes horizontal class="default-theme" style="height: 100%">
                <pane>
                    <!-- Horizontal Split: Sidebar / Graph / Chat -->
                    <div class="h-full w-full">
                        <splitpanes class="default-theme" style="height: 100%">
                            <pane min-size="15" size="20">
                                <Sidebar />
                            </pane>
                            <pane min-size="30">
                                <GitGraph />
                            </pane>
                            <pane min-size="20" size="25">
                                <ChatPanel />
                            </pane>
                        </splitpanes>
                    </div>
                </pane>
                <pane v-if="isBottomPanelOpen" size="30" min-size="10">
                    <BottomPanel @close="isBottomPanelOpen = false" />
                </pane>
            </splitpanes>
        </div>
        <Footer @togglePanel="isBottomPanelOpen = !isBottomPanelOpen" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import GitGraph from './GitGraph.vue'
import ChatPanel from './ChatPanel.vue'
import Footer from './Footer.vue'
import BottomPanel from './BottomPanel.vue'
import { onMounted } from 'vue'

const isBottomPanelOpen = ref(false)

onMounted(() => {
    console.log('MainLayout mounted')
})
</script>

<style>
.splitpanes__splitter {
    background-color: #333;
    width: 2px;
    border-left: 1px solid #1e1e1e;
    border-right: 1px solid #1e1e1e;
}
.splitpanes__splitter:hover {
    background-color: #007acc;
}
</style>
