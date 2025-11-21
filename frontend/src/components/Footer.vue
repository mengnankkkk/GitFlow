<template>
    <footer class="h-6 bg-[#007acc] text-white text-xs flex items-center px-3 justify-between shrink-0 select-none">
        <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-1 hover:bg-white/10 px-1 rounded cursor-pointer">
                <i class="fa-solid fa-code-branch"></i>
                <span>hotfix-NPE</span>
            </div>
            <div @click="$emit('togglePanel')" class="flex items-center space-x-1 hover:bg-white/10 px-1 rounded cursor-pointer" title="Toggle Panel">
                <i class="fa-solid fa-arrows-rotate"></i>
                <span>0 ↓ 1 ↑</span>
            </div>
        </div>
        <div class="flex items-center space-x-4">
             <span>Ln 12, Col 45</span>
             <span>UTF-8</span>
             <div class="flex items-center space-x-1">
                <i class="fa-solid fa-check-circle"></i>
                <span>Spring AI Ready</span>
             </div>
        </div>
    </footer>
</template>

<script setup>
defineEmits(['togglePanel'])
</script>
