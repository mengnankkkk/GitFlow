import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import GitGraph from './components/GitGraph';
import ChatPanel from './components/ChatPanel';
import Footer from './components/Footer';
import BottomPanel from './components/BottomPanel';
import './styles/App.css';

function App() {
    const [isBottomPanelOpen, setIsBottomPanelOpen] = useState(false);

    return (
        <div className="app-container">
            <Header />

            <div className="main-content">
                <div className="grid-layout">
                    <div className="sidebar-area">
                        <Sidebar />
                    </div>

                    <div className="main-area">
                        <GitGraph />
                    </div>

                    <div className="chat-area">
                        <ChatPanel />
                    </div>
                </div>
            </div>

            <Footer onTogglePanel={() => setIsBottomPanelOpen(!isBottomPanelOpen)} />

            {isBottomPanelOpen && (
                <div className="bottom-panel">
                    <BottomPanel onClose={() => setIsBottomPanelOpen(false)} />
                </div>
            )}
        </div>
    );
}

export default App;
