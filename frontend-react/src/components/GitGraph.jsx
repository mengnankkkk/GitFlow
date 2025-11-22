import React, { useState, useEffect } from 'react';
import { gitAPI } from '../services/api';
import './GitGraph.css';

function GitGraph() {
    const [repoPath] = useState('E:\\github\\GitFlow');
    const [commits, setCommits] = useState([]);
    const [selectedCommit, setSelectedCommit] = useState(null);
    const [loading, setLoading] = useState(false);

    const loadCommits = async () => {
        setLoading(true);
        try {
            const response = await gitAPI.getCommitLog(repoPath, 50);
            setCommits(response.commits || []);
            console.log('Commits loaded:', response);
        } catch (err) {
            console.error('Failed to load commits:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCommits();
    }, []);

    const formatDate = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (hours < 1) return '刚刚';
        if (hours < 24) return `${hours} 小时前`;
        if (days < 7) return `${days} 天前`;
        return date.toLocaleDateString('zh-CN');
    };

    return (
        <div className="git-graph">
            <div className="graph-header">
                <h3>提交历史</h3>
                <div className="graph-actions">
                    <button className="action-btn" onClick={loadCommits} disabled={loading} title="刷新">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M13.65 2.35A7.5 7.5 0 0 0 1.5 8h1.5a6 6 0 1 1 1.06 3.44l1.06-1.06-3 3v-3l1.06 1.06A7.5 7.5 0 0 0 13.65 2.35z" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="graph-content">
                <div className="commit-list">
                    {loading && <div className="loading-message">加载中...</div>}
                    {commits.map((commit, index) => (
                        <div
                            key={commit.hash || index}
                            className={`commit-item ${selectedCommit?.hash === commit.hash ? 'selected' : ''}`}
                            onClick={() => setSelectedCommit(commit)}
                        >
                            <div className="commit-graph">
                                <div className="graph-line"></div>
                                <div className="graph-dot"></div>
                            </div>
                            <div className="commit-info">
                                <div className="commit-message">{commit.message || commit.shortMessage}</div>
                                <div className="commit-meta">
                                    <span className="commit-hash">{commit.hash?.substring(0, 7)}</span>
                                    <span className="commit-author">{commit.author || commit.authorName}</span>
                                    <span className="commit-date">{formatDate(commit.timestamp || commit.commitTime)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {selectedCommit && (
                    <div className="commit-details">
                        <div className="details-header">
                            <h4>提交详情</h4>
                            <button className="close-btn" onClick={() => setSelectedCommit(null)}>×</button>
                        </div>
                        <div className="details-content">
                            <div className="detail-row">
                                <span className="detail-label">提交哈希:</span>
                                <span className="detail-value">{selectedCommit.hash}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">提交信息:</span>
                                <span className="detail-value">{selectedCommit.message || selectedCommit.shortMessage}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">作者:</span>
                                <span className="detail-value">{selectedCommit.author || selectedCommit.authorName}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">时间:</span>
                                <span className="detail-value">{formatDate(selectedCommit.timestamp || selectedCommit.commitTime)}</span>
                            </div>
                        </div>
                        <div className="diff-viewer">
                            <h5>文件变更</h5>
                            <div className="diff-content">
                                <pre className="diff-text">
                                    {`点击文件查看详细 Diff (功能待实现)`}
                                </pre>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default GitGraph;
