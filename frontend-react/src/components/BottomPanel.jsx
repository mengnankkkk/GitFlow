import React, { useState } from 'react';
import './BottomPanel.css';

function BottomPanel({ onClose }) {
    const [activeTab, setActiveTab] = useState('terminal');

    return (
        <div className="bottom-panel-container">
            <div className="panel-header">
                <div className="panel-tabs">
                    <button
                        className={`tab ${activeTab === 'terminal' ? 'active' : ''}`}
                        onClick={() => setActiveTab('terminal')}
                    >
                        终端
                    </button>
                    <button
                        className={`tab ${activeTab === 'output' ? 'active' : ''}`}
                        onClick={() => setActiveTab('output')}
                    >
                        输出
                    </button>
                    <button
                        className={`tab ${activeTab === 'problems' ? 'active' : ''}`}
                        onClick={() => setActiveTab('problems')}
                    >
                        问题
                    </button>
                </div>
                <button className="close-panel-btn" onClick={onClose}>×</button>
            </div>

            <div className="panel-content">
                {activeTab === 'terminal' && (
                    <div className="terminal-view">
                        <div className="terminal-output">
                            <div className="terminal-line">
                                <span className="terminal-prompt">$</span>
                                <span className="terminal-text">npm start</span>
                            </div>
                            <div className="terminal-line">
                                <span className="terminal-text">Starting Electron Forge...</span>
                            </div>
                            <div className="terminal-line">
                                <span className="terminal-text terminal-success">✓ Application started successfully</span>
                            </div>
                        </div>
                        <div className="terminal-input-line">
                            <span className="terminal-prompt">$</span>
                            <input
                                type="text"
                                className="terminal-input"
                                placeholder="输入命令..."
                                autoFocus
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'output' && (
                    <div className="output-view">
                        <div className="output-line">[INFO] Application initialized</div>
                        <div className="output-line">[INFO] Connecting to backend...</div>
                        <div className="output-line output-success">[SUCCESS] Backend connected</div>
                    </div>
                )}

                {activeTab === 'problems' && (
                    <div className="problems-view">
                        <div className="no-problems">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
                                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                            </svg>
                            <p>没有发现问题</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BottomPanel;
