/**
 * Git API 调用工具
 * 与后端 Spring Boot 服务通信
 */

const API_BASE_URL = 'http://localhost:12345/api/git';

/**
 * 规范化路径 - 将 Windows 反斜杠路径转换为正斜杠
 * @param {string} path - 原始路径
 * @returns {string} 规范化后的路径
 */
function normalizePath(path) {
    if (!path) return path;
    // 将所有反斜杠替换为正斜杠
    return path.replace(/\\/g, '/');
}

/**
 * 通用请求处理函数
 */
async function request(url, options = {}) {
    // 创建一个AbortController用于超时控制
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10秒超时

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        clearTimeout(timeoutId);

        // 检查响应是否为JSON
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            throw new Error('后端服务未响应或返回了非JSON数据，请检查后端服务是否正常运行');
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || '请求失败');
        }

        return data;
    } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            throw new Error('请求超时，请检查后端服务(localhost:12345)是否启动');
        }

        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            throw new Error('无法连接到后端服务，请确保后端服务(localhost:12345)已启动');
        }

        console.error('API 请求错误:', error);
        throw error;
    }
}

/**
 * 获取仓库状态
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 状态对象，包含 added, modified, deleted, untracked 等
 */
export async function getStatus(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/status?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url);
}

/**
 * 获取文件列表
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 包含 files 数组的对象
 */
export async function listFiles(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/files?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url);
}

/**
 * 获取文件内容
 * @param {string} repoPath - 仓库路径
 * @param {string} filePath - 文件路径
 * @param {string} ref - Git 引用（可选，默认 HEAD）
 * @returns {Promise<Object>} 包含 content 和 filePath 的对象
 */
export async function getFileContent(repoPath, filePath, ref = null) {
    const normalizedPath = normalizePath(repoPath);
    let url = `${API_BASE_URL}/file-content?repoPath=${encodeURIComponent(normalizedPath)}&filePath=${encodeURIComponent(filePath)}`;
    if (ref) {
        url += `&ref=${encodeURIComponent(ref)}`;
    }
    return await request(url);
}

/**
 * 获取提交历史
 * @param {string} repoPath - 仓库路径
 * @param {number} limit - 限制数量（默认 50）
 * @returns {Promise<Object>} 包含 commits 数组的对象
 */
export async function getCommitLog(repoPath, limit = 50) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/log?repoPath=${encodeURIComponent(normalizedPath)}&limit=${limit}`;
    return await request(url);
}

/**
 * 暂存文件
 * @param {string} repoPath - 仓库路径
 * @param {string[]} files - 要暂存的文件列表
 * @returns {Promise<Object>} 操作结果
 */
export async function stageFiles(repoPath, files) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/stage`;
    return await request(url, {
        method: 'POST',
        body: JSON.stringify({ repoPath: normalizedPath, files }),
    });
}

/**
 * 提交更改
 * @param {string} repoPath - 仓库路径
 * @param {string} message - 提交信息
 * @param {string[]} files - 要提交的文件列表（可选，为空则提交所有暂存的文件）
 * @returns {Promise<Object>} 提交结果，包含 commit 信息
 */
export async function commitChanges(repoPath, message, files = null) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/commit`;
    return await request(url, {
        method: 'POST',
        body: JSON.stringify({ repoPath: normalizedPath, message, files }),
    });
}

/**
 * 创建分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function createBranch(repoPath, branchName) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/branch?repoPath=${encodeURIComponent(normalizedPath)}&branchName=${encodeURIComponent(branchName)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * 重置到指定提交
 * @param {string} repoPath - 仓库路径
 * @param {string} ref - Git 引用
 * @returns {Promise<Object>} 操作结果
 */
export async function reset(repoPath, ref) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/reset?repoPath=${encodeURIComponent(normalizedPath)}&ref=${encodeURIComponent(ref)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * Git Fetch - 从远程仓库获取更新
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 操作结果
 */
export async function fetch(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/fetch?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * Git Pull - 拉取并合并远程分支
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 操作结果
 */
export async function pull(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/pull?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * Git Push - 推送到远程仓库
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 操作结果
 */
export async function push(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/push?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * Git Stash - 暂存当前工作区
 * @param {string} repoPath - 仓库路径
 * @param {string} message - Stash 消息（可选）
 * @returns {Promise<Object>} 操作结果
 */
export async function stash(repoPath, message = null) {
    const normalizedPath = normalizePath(repoPath);
    let url = `${API_BASE_URL}/stash?repoPath=${encodeURIComponent(normalizedPath)}`;
    if (message) {
        url += `&message=${encodeURIComponent(message)}`;
    }
    return await request(url, {
        method: 'POST',
    });
}

/**
 * Git Stash Pop - 恢复最近的 stash
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 操作结果
 */
export async function stashPop(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/stash-pop?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * 列出所有分支
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 包含 branches 和 currentBranch 的对象
 */
export async function listBranches(repoPath) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/branches?repoPath=${encodeURIComponent(normalizedPath)}`;
    return await request(url);
}

/**
 * 切换分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function checkoutBranch(repoPath, branchName) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/checkout?repoPath=${encodeURIComponent(normalizedPath)}&branchName=${encodeURIComponent(branchName)}`;
    return await request(url, {
        method: 'POST',
    });
}

/**
 * 删除分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function deleteBranch(repoPath, branchName) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/branch?repoPath=${encodeURIComponent(normalizedPath)}&branchName=${encodeURIComponent(branchName)}`;
    return await request(url, {
        method: 'DELETE',
    });
}

/**
 * 合并分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 要合并的分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function mergeBranch(repoPath, branchName) {
    const normalizedPath = normalizePath(repoPath);
    const url = `${API_BASE_URL}/merge?repoPath=${encodeURIComponent(normalizedPath)}&branchName=${encodeURIComponent(branchName)}`;
    return await request(url, {
        method: 'POST',
    });
}
