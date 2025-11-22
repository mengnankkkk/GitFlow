import React, { useState } from 'react';
import './Header.css';

function Header() {
    const [showGitMenu, setShowGitMenu] = useState(false);
    const [repoPath, setRepoPath] = useState('未选择仓库');

    const handleMinimize = () => {
        window.electronAPI.minimizeWindow();
    };

    const handleMaximize = () => {
        window.electronAPI.maximizeWindow();
    };

    const handleClose = () => {
        window.electronAPI.closeWindow();
    };

    const handleGitOperation = (operation) => {
        console.log('Git operation:', operation);
        setShowGitMenu(false);
        // TODO: 实现具体的 Git 操作
    };

    return (
        <header className="header">
            <div className="header-left">
                <div className="app-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.62 11.108l-8.731-8.729a2.252 2.252 0 0 0-3.182 0L7.825 4.261l2.066 2.066a1.5 1.5 0 0 1 1.896 1.896l1.991 1.991a1.5 1.5 0 1 1-.672.672l-1.991-1.991a1.502 1.502 0 0 1-.247 1.768l-.002.002a1.5 1.5 0 1 1-2.122-2.122l.002-.002a1.502 1.502 0 0 1 1.768-.247l1.991-1.991a1.5 1.5 0 0 1-.672-.672L9.767 3.565 2.38 10.952a2.252 2.252 0 0 0 0 3.182l8.731 8.729a2.252 2.252 0 0 0 3.182 0l8.729-8.731a2.252 2.252 0 0 0 0-3.182z" />
                    </svg>
                </div>
                <span className="app-title">GitFlow AI</span>

                <div className="git-menu-container">
                    <button
                        className="menu-button"
                        onClick={() => setShowGitMenu(!showGitMenu)}
                    >
                        Git 工具
                        <span className="menu-arrow">▼</span>
                    </button>

                    {showGitMenu && (
                        <div className="dropdown-menu">
                            <div className="menu-item" onClick={() => handleGitOperation('pull')}>
                                <span className="menu-icon">⬇</span>
                                拉取 (Pull)
                            </div>
                            <div className="menu-item" onClick={() => handleGitOperation('push')}>
                                <span className="menu-icon">⬆</span>
                                推送 (Push)
                            </div>
                            <div className="menu-divider"></div>
                            <div className="menu-item" onClick={() => handleGitOperation('commit')}>
                                <span className="menu-icon">✓</span>
                                提交 (Commit)
                            </div>
                            <div className="menu-item" onClick={() => handleGitOperation('branch')}>
                                <span className="menu-icon">⎇</span>
                                分支管理
                            </div>
                            <div className="menu-divider"></div>
                            <div className="menu-item" onClick={() => handleGitOperation('stash')}>
                                <span className="menu-icon">📦</span>
                                暂存 (Stash)
                            </div>
                            <div className="menu-item" onClick={() => handleGitOperation('merge')}>
                                <span className="menu-icon">🔀</span>
                                合并 (Merge)
                            </div>
                        </div>
                    )}
                </div>

                <div className="repo-path">
                    <span className="path-icon">📁</span>
                    <span className="path-text">{repoPath}</span>
                </div>
            </div>

            <div className="header-right">
                <div className="window-controls">
                    <button className="control-btn minimize" onClick={handleMinimize} title="最小化">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <rect x="0" y="5" width="12" height="2" fill="currentColor" />
                        </svg>
                    </button>
                    <button className="control-btn maximize" onClick={handleMaximize} title="最大化">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                    <button className="control-btn close" onClick={handleClose} title="关闭">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
