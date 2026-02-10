
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingView from './views/LandingView';
import CoreDashboard from './views/CoreDashboard';
import LabView from './views/LabView';
import AgentsView from './views/AgentsView';
import TasksView from './views/TasksView';
import FeatureProposalsView from './views/FeatureProposalsView';
import LogsView from './views/LogsView';
import VaultView from './views/VaultView';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import CommandPalette from './components/CommandPalette';

const App: React.FC = () => {
  const [systemStable, setSystemStable] = useState(99.9);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStable(prev => {
        const fluctuation = (Math.random() - 0.5) * 0.1;
        return Number((prev + fluctuation).toFixed(1));
      });
    }, 5000);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <HashRouter>
      <AppContent 
        systemStable={systemStable} 
        isPaletteOpen={isPaletteOpen} 
        setIsPaletteOpen={setIsPaletteOpen} 
      />
    </HashRouter>
  );
};

const AppContent: React.FC<{ 
  systemStable: number; 
  isPaletteOpen: boolean; 
  setIsPaletteOpen: (v: boolean) => void; 
}> = ({ systemStable, isPaletteOpen, setIsPaletteOpen }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none z-0"></div>
      <div className="fixed inset-0 scanline opacity-30 pointer-events-none z-10"></div>
      
      {!isLanding && (
        <Navbar 
          systemStable={systemStable} 
          onOpenPalette={() => setIsPaletteOpen(true)} 
        />
      )}
      
      <div className="flex flex-1 overflow-hidden z-20">
        {!isLanding && <Sidebar />}
        
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
          <Routes>
            <Route path="/" element={<LandingView />} />
            <Route path="/core" element={<CoreDashboard />} />
            <Route path="/lab" element={<LabView />} />
            <Route path="/agents" element={<AgentsView />} />
            <Route path="/tasks" element={<TasksView />} />
            <Route path="/proposals" element={<FeatureProposalsView />} />
            <Route path="/logs" element={<LogsView />} />
            <Route path="/vault" element={<VaultView />} />
          </Routes>
        </main>
      </div>

      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />

      {!isLanding && (
        <footer className="h-6 border-t border-primary/10 bg-void-black flex items-center px-4 justify-between z-50 text-[9px] font-terminal uppercase tracking-widest text-primary/40">
          <div className="flex items-center gap-4">
            <span className="text-primary flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              SYSTEM_READY
            </span>
            <span>LATENCY: 14MS</span>
            <span>LOCATION: [HIDDEN_ENCRYPTED]</span>
            <span className="ml-4 opacity-50">PRESS CTRL+K TO COMMAND</span>
          </div>
          <div className="flex items-center gap-4">
            <span>ENCRYPTION: AES-256</span>
            <span>FAFVERSE_OS v4.0.1</span>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
