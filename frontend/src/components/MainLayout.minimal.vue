<template>
    <div class="bg-[#1e1e1e] text-gray-300 font-sans h-screen flex flex-col items-center justify-center">
        <h1 class="text-2xl mb-4">Git-Flow AI - 最小测试版本</h1>
        <p class="text-sm text-gray-500">如果你能看到这个，说明基础渲染正常</p>
        <button
            @click="testApi"
            class="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded"
        >
            测试 API 连接
        </button>
        <div v-if="apiResult" class="mt-4 p-4 bg-[#2d2d30] rounded max-w-2xl">
            <pre class="text-xs">{{ apiResult }}</pre>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { getStatus } from '../utils/gitApi'

const apiResult = ref(null)

const testApi = async () => {
    try {
        const result = await getStatus('E:\\github\\GitFlow')
        apiResult.value = JSON.stringify(result, null, 2)
    } catch (err) {
        apiResult.value = '错误: ' + err.message
    }
}
</script>
