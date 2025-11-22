import axios from 'axios';

// 后端 API 基础 URL
const API_BASE_URL = 'http://localhost:8080/api';

// 创建 axios 实例
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 请求拦截器
apiClient.interceptors.request.use(
    (config) => {
        console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);

// 响应拦截器
apiClient.interceptors.response.use(
    (response) => {
        console.log('API Response:', response.status, response.data);
        return response.data;
    },
    (error) => {
        console.error('Response Error:', error);
        if (error.response) {
            console.error('Error Status:', error.response.status);
            console.error('Error Data:', error.response.data);
        } else if (error.request) {
            console.error('No Response:', error.request);
        } else {
            console.error('Request Config Error:', error.message);
        }
        return Promise.reject(error);
    }
);

// ========== Git API ==========

export const gitAPI = {
    // 获取仓库状态
    getStatus: async (repoPath) => {
        return await apiClient.get('/git/status', { params: { repoPath } });
    },

    // 获取文件列表
    listFiles: async (repoPath) => {
        return await apiClient.get('/git/files', { params: { repoPath } });
    },

    // 获取文件内容
    getFileContent: async (repoPath, filePath, ref = null) => {
        return await apiClient.get('/git/file-content', {
            params: { repoPath, filePath, ref }
        });
    },

    // 获取提交历史
    getCommitLog: async (repoPath, limit = 50) => {
        return await apiClient.get('/git/log', { params: { repoPath, limit } });
    },

    // 暂存文件
    stageFiles: async (repoPath, files) => {
        return await apiClient.post('/git/stage', { repoPath, files });
    },

    // 提交更改
    commit: async (repoPath, message, files = null) => {
        return await apiClient.post('/git/commit', { repoPath, message, files });
    },

    // 创建分支
    createBranch: async (repoPath, branchName) => {
        return await apiClient.post('/git/branch', null, {
            params: { repoPath, branchName }
        });
    },

    // 重置到指定提交
    reset: async (repoPath, ref) => {
        return await apiClient.post('/git/reset', null, {
            params: { repoPath, ref }
        });
    },

    // Fetch
    fetch: async (repoPath) => {
        return await apiClient.post('/git/fetch', null, { params: { repoPath } });
    },

    // Pull
    pull: async (repoPath) => {
        return await apiClient.post('/git/pull', null, { params: { repoPath } });
    },

    // Push
    push: async (repoPath) => {
        return await apiClient.post('/git/push', null, { params: { repoPath } });
    },

    // Stash
    stash: async (repoPath, message = null) => {
        return await apiClient.post('/git/stash', null, {
            params: { repoPath, message }
        });
    },

    // Stash Pop
    stashPop: async (repoPath) => {
        return await apiClient.post('/git/stash-pop', null, { params: { repoPath } });
    },

    // 列出所有分支
    listBranches: async (repoPath) => {
        return await apiClient.get('/git/branches', { params: { repoPath } });
    },

    // 切换分支
    checkoutBranch: async (repoPath, branchName) => {
        return await apiClient.post('/git/checkout', null, {
            params: { repoPath, branchName }
        });
    },

    // 删除分支
    deleteBranch: async (repoPath, branchName) => {
        return await apiClient.delete('/git/branch', {
            params: { repoPath, branchName }
        });
    },

    // 合并分支
    mergeBranch: async (repoPath, branchName) => {
        return await apiClient.post('/git/merge', null, {
            params: { repoPath, branchName }
        });
    },
};

// ========== AI API (暂时注释，等后端启用) ==========

export const aiAPI = {
    // 发送聊天消息
    sendMessage: async (message, repoPath = '') => {
        // TODO: 等待后端 AI 接口启用
        // return await apiClient.post('/ai/chat', { message, repoPath });

        // 临时模拟响应
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    reply: `这是一个模拟的 AI 响应。你说: "${message}"`
                });
            }, 1000);
        });
    },
};

export default apiClient;
