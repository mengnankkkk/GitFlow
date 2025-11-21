<template>
    <aside class="h-full w-full bg-[#1e1e1e] border-l border-[#333] flex flex-col shadow-xl z-10">
        <!-- Header -->
        <div class="h-9 border-b border-[#333] flex items-center justify-between px-3 bg-[#252526]">
            <div class="flex items-center space-x-2 text-purple-400 font-semibold text-sm">
                <i class="fa-solid fa-robot"></i>
                <span>AI Copilot</span>
            </div>
            <div class="flex space-x-2 text-gray-500">
                <i class="fa-solid fa-eraser hover:text-gray-300 cursor-pointer text-xs" title="清空历史"></i>
                <i class="fa-solid fa-expand hover:text-gray-300 cursor-pointer text-xs"></i>
            </div>
        </div>

        <!-- Chat Area -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1e1e1e]">
            
            <!-- AI Message -->
            <div class="flex items-start space-x-2">
                <div class="w-6 h-6 rounded bg-purple-600 flex items-center justify-center shrink-0 text-xs text-white">AI</div>
                <div class="bg-[#2d2d30] p-2.5 rounded-lg rounded-tl-none text-sm text-gray-300 border border-[#3e3e42]">
                    <p>你好！我是你的 Git 智能助手。我可以帮你：</p>
                    <ul class="list-disc list-inside mt-2 text-xs text-gray-400 space-y-1">
                        <li>解释当前变更的代码逻辑</li>
                        <li>自然语言创建/合并分支</li>
                        <li>分析 Git 提交历史</li>
                    </ul>
                </div>
            </div>

            <!-- User Message -->
            <div class="flex items-start space-x-2 flex-row-reverse space-x-reverse">
                <div class="w-6 h-6 rounded bg-blue-600 flex items-center justify-center shrink-0 text-xs text-white">Me</div>
                <div class="bg-[#2b3141] p-2.5 rounded-lg rounded-tr-none text-sm text-gray-200 border border-blue-900/30">
                    帮我把当前分支回滚一个版本，并创建一个叫 hotfix-NPE 的新分支。
                </div>
            </div>

            <!-- AI Tool Execution (Thinking Process) -->
            <div class="flex flex-col space-y-2 pl-8">
                <div class="text-xs text-gray-500 flex items-center space-x-2">
                    <i class="fa-solid fa-gear fa-spin"></i>
                    <span>正在分析意图...</span>
                </div>
                <div class="bg-[#252526] border border-purple-500/20 rounded p-2 text-xs font-mono text-purple-300">
                    <div class="flex items-center justify-between mb-1">
                        <span class="font-bold text-purple-400">Call Tool:</span>
                        <i class="fa-solid fa-check text-green-500"></i>
                    </div>
                    > git reset --hard HEAD~1<br>
                    > git checkout -b hotfix-NPE
                </div>
            </div>

                <!-- AI Final Result -->
                <div class="flex items-start space-x-2">
                <div class="w-6 h-6 rounded bg-purple-600 flex items-center justify-center shrink-0 text-xs text-white">AI</div>
                <div class="bg-[#2d2d30] p-2.5 rounded-lg rounded-tl-none text-sm text-gray-300 border border-[#3e3e42]">
                    <p>✅ 执行完成！</p>
                    <p class="mt-1">已回滚到 <span class="text-yellow-500 font-mono">a1b2c3d</span> 并创建了新分支 <span class="text-green-400 font-mono">hotfix-NPE</span>。</p>
                </div>
            </div>

        </div>

        <!-- Input Area -->
        <div class="p-3 border-t border-[#333] bg-[#252526]">
            <div class="relative">
                <input type="text" class="w-full bg-[#1e1e1e] text-gray-200 text-sm py-2.5 pl-3 pr-10 rounded border border-[#3e3e42] focus:border-purple-500 focus:outline-none placeholder-gray-600" placeholder="输入 Git 指令，例如：合并 dev 分支...">
                <button class="absolute right-2 top-1.5 text-gray-500 hover:text-purple-500">
                    <i class="fa-solid fa-paper-plane"></i>
                </button>
            </div>
            <div class="flex justify-between items-center mt-2">
                <div class="text-[10px] text-gray-500">
                    Model: <span class="text-gray-400">Qwen-Max</span>
                </div>
                <div class="flex space-x-2">
                        <button class="text-[10px] px-2 py-0.5 bg-[#333] rounded text-gray-400 hover:text-white border border-transparent hover:border-gray-500">生成 Commit</button>
                        <button class="text-[10px] px-2 py-0.5 bg-[#333] rounded text-gray-400 hover:text-white border border-transparent hover:border-gray-500">代码 Review</button>
                </div>
            </div>
        </div>
    </aside>
</template>

<script setup>
// ChatPanel logic here
</script>
