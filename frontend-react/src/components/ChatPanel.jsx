import React, { useState, useRef, useEffect } from 'react';
import { aiAPI } from '../services/api';
import './ChatPanel.css';

function ChatPanel() {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: '你好！我是 GitFlow AI 助手。我可以帮助你进行 Git 操作、代码审查和提交信息生成。有什么我可以帮助你的吗？'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage = {
            role: 'user',
            content: inputValue
        };

        setMessages([...messages, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await aiAPI.sendMessage(inputValue);

            const assistantMessage = {
                role: 'assistant',
                content: response.reply || '抱歉，我现在无法回答。'
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error('AI 请求失败:', error);
            const errorMessage = {
                role: 'assistant',
                content: '抱歉，发生了错误。请稍后再试。'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-panel">
            <div className="chat-header">
                <h3>AI 助手</h3>
                <button className="clear-btn" onClick={() => setMessages([])}>
                    清空对话
                </button>
            </div>

            <div className="chat-messages">
                {messages.map((message, index) => (
                    <div key={index} className={`message ${message.role}`}>
                        <div className="message-avatar">
                            {message.role === 'user' ? '👤' : '🤖'}
                        </div>
                        <div className="message-content">
                            <div className="message-text">{message.content}</div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="message assistant">
                        <div className="message-avatar">🤖</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
                <textarea
                    className="chat-input"
                    placeholder="输入消息... (Shift+Enter 换行)"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    rows={3}
                />
                <button
                    className="send-btn"
                    onClick={handleSend}
                    disabled={!inputValue.trim() || isLoading}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default ChatPanel;
