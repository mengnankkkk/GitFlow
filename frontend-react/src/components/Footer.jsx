import React from 'react';
import './Footer.css';

function Footer({ onTogglePanel }) {
    return (
        <footer className="footer">
            <div className="footer-left">
                <div className="status-item">
                    <span className="status-icon">⎇</span>
                    <span className="status-text">main</span>
                </div>
                <div className="status-item">
                    <span className="status-icon">↓</span>
                    <span className="status-text">0</span>
                    <span className="status-icon">↑</span>
                    <span className="status-text">0</span>
                </div>
                <div className="status-item">
                    <span className="status-icon">✓</span>
                    <span className="status-text">3 个文件已更改</span>
                </div>
            </div>

            <div className="footer-right">
                <button className="footer-btn" onClick={onTogglePanel} title="切换终端">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M1.5 3.5h13v9h-13v-9zm1 1v7h11v-7h-11zm1.5 1.5h1v1h-1v-1zm2 0h1v1h-1v-1z" />
                    </svg>
                    <span>终端</span>
                </button>
                <div className="status-item">
                    <span className="status-text">UTF-8</span>
                </div>
                <div className="status-item">
                    <span className="status-text">LF</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
