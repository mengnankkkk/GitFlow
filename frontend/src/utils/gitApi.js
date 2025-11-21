/**
 * Git API 调用工具
 * 与后端 Spring Boot 服务通信
 */

const API_BASE_URL = 'http://localhost:12345/api/git';

/**
 * 通用请求处理函数
 */
async function request(url, options = {}) {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || '请求失败');
        }

        return data;
    } catch (error) {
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
    const url = `${API_BASE_URL}/status?repoPath=${encodeURIComponent(repoPath)}`;
    return await request(url);
}

/**
 * 获取文件列表
 * @param {string} repoPath - 仓库路径
 * @returns {Promise<Object>} 包含 files 数组的对象
 */
export async function listFiles(repoPath) {
    const url = `${API_BASE_URL}/files?repoPath=${encodeURIComponent(repoPath)}`;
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
    let url = `${API_BASE_URL}/file-content?repoPath=${encodeURIComponent(repoPath)}&filePath=${encodeURIComponent(filePath)}`;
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
    const url = `${API_BASE_URL}/log?repoPath=${encodeURIComponent(repoPath)}&limit=${limit}`;
    return await request(url);
}

/**
 * 暂存文件
 * @param {string} repoPath - 仓库路径
 * @param {string[]} files - 要暂存的文件列表
 * @returns {Promise<Object>} 操作结果
 */
export async function stageFiles(repoPath, files) {
    const url = `${API_BASE_URL}/stage`;
    return await request(url, {
        method: 'POST',
        body: JSON.stringify({ repoPath, files }),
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
    const url = `${API_BASE_URL}/commit`;
    return await request(url, {
        method: 'POST',
        body: JSON.stringify({ repoPath, message, files }),
    });
}

/**
 * 创建分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function createBranch(repoPath, branchName) {
    const url = `${API_BASE_URL}/branch?repoPath=${encodeURIComponent(repoPath)}&branchName=${encodeURIComponent(branchName)}`;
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
    const url = `${API_BASE_URL}/reset?repoPath=${encodeURIComponent(repoPath)}&ref=${encodeURIComponent(ref)}`;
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
    const url = `${API_BASE_URL}/fetch?repoPath=${encodeURIComponent(repoPath)}`;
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
    const url = `${API_BASE_URL}/pull?repoPath=${encodeURIComponent(repoPath)}`;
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
    const url = `${API_BASE_URL}/push?repoPath=${encodeURIComponent(repoPath)}`;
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
    let url = `${API_BASE_URL}/stash?repoPath=${encodeURIComponent(repoPath)}`;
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
    const url = `${API_BASE_URL}/stash-pop?repoPath=${encodeURIComponent(repoPath)}`;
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
    const url = `${API_BASE_URL}/branches?repoPath=${encodeURIComponent(repoPath)}`;
    return await request(url);
}

/**
 * 切换分支
 * @param {string} repoPath - 仓库路径
 * @param {string} branchName - 分支名称
 * @returns {Promise<Object>} 操作结果
 */
export async function checkoutBranch(repoPath, branchName) {
    const url = `${API_BASE_URL}/checkout?repoPath=${encodeURIComponent(repoPath)}&branchName=${encodeURIComponent(branchName)}`;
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
    const url = `${API_BASE_URL}/branch?repoPath=${encodeURIComponent(repoPath)}&branchName=${encodeURIComponent(branchName)}`;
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
    const url = `${API_BASE_URL}/merge?repoPath=${encodeURIComponent(repoPath)}&branchName=${encodeURIComponent(branchName)}`;
    return await request(url, {
        method: 'POST',
    });
}
