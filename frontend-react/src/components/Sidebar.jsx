import React, { useState, useEffect } from 'react';
import { gitAPI } from '../services/api';
import './Sidebar.css';

function Sidebar() {
    const [repoPath, setRepoPath] = useState('E:\\github\\GitFlow'); // 默认仓库路径
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // 加载仓库状态
    const loadStatus = async () => {
        if (!repoPath) return;

        setLoading(true);
        setError(null);
        try {
            const response = await gitAPI.getStatus(repoPath);
            setStatus(response);
            console.log('Git Status:', response);
        } catch (err) {
            console.error('Failed to load git status:', err);
            setError('无法加载仓库状态');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStatus();
    }, [repoPath]);

    const handleStageFile = async (file) => {
        try {
            await gitAPI.stageFiles(repoPath, [file]);
            loadStatus(); // 重新加载状态
        } catch (err) {
            console.error('Failed to stage file:', err);
            alert('暂存文件失败: ' + err.message);
        }
    };

    const handleCommit = async () => {
        const message = prompt('请输入提交信息:');
        if (!message) return;

        try {
            await gitAPI.commit(repoPath, message);
            alert('提交成功！');
            loadStatus(); // 重新加载状态
        } catch (err) {
            console.error('Failed to commit:', err);
            alert('提交失败: ' + err.message);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'MODIFIED': return 'M';
            case 'ADDED': return 'A';
            case 'DELETED': return 'D';
            case 'RENAMED': return 'R';
            case 'UNTRACKED': return 'U';
            default: return '?';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'MODIFIED': return 'var(--accent-blue)';
            case 'ADDED': return 'var(--accent-green)';
            case 'DELETED': return 'var(--accent-red)';
            case 'RENAMED': return 'var(--accent-orange)';
            case 'UNTRACKED': return 'var(--text-secondary)';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h3>文件变更</h3>
                <button className="refresh-btn" onClick={loadStatus} title="刷新" disabled={loading}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M13.65 2.35A7.5 7.5 0 0 0 1.5 8h1.5a6 6 0 1 1 1.06 3.44l1.06-1.06-3 3v-3l1.06 1.06A7.5 7.5 0 0 0 13.65 2.35z" />
                    </svg>
                </button>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {loading && (
                <div className="loading-message">
                    加载中...
                </div>
            )}

            <div className="file-sections">
                {/* 已暂存的文件 */}
                <div className="file-section">
                    <div className="section-header">
                        <span className="section-title">
                            已暂存的更改 ({status?.staged?.length || 0})
                        </span>
                    </div>
                    <div className="file-list">
                        {status?.staged?.map((file, index) => (
                            <div key={index} className="file-item">
                                <span
                                    className="file-status"
                                    style={{ color: getStatusColor(file.status) }}
                                >
                                    {getStatusIcon(file.status)}
                                </span>
                                <span className="file-path">{file.path}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 未暂存的文件 */}
                <div className="file-section">
                    <div className="section-header">
                        <span className="section-title">
                            更改 ({status?.unstaged?.length || 0})
                        </span>
                    </div>
                    <div className="file-list">
                        {status?.unstaged?.map((file, index) => (
                            <div
                                key={index}
                                className="file-item"
                                onClick={() => handleStageFile(file.path)}
                            >
                                <span
                                    className="file-status"
                                    style={{ color: getStatusColor(file.status) }}
                                >
                                    {getStatusIcon(file.status)}
                                </span>
                                <span className="file-path">{file.path}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 未跟踪的文件 */}
                {status?.untracked && status.untracked.length > 0 && (
                    <div className="file-section">
                        <div className="section-header">
                            <span className="section-title">
                                未跟踪的文件 ({status.untracked.length})
                            </span>
                        </div>
                        <div className="file-list">
                            {status.untracked.map((file, index) => (
                                <div
                                    key={index}
                                    className="file-item"
                                    onClick={() => handleStageFile(file)}
                                >
                                    <span
                                        className="file-status"
                                        style={{ color: getStatusColor('UNTRACKED') }}
                                    >
                                        U
                                    </span>
                                    <span className="file-path">{file}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="sidebar-footer">
                <button
                    className="commit-btn"
                    onClick={handleCommit}
                    disabled={!status?.staged || status.staged.length === 0}
                >
                    提交更改
                </button>
            </div>
        </div>
    );
}

export default Sidebar;
