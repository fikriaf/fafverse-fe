
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  systemStable: number;
  onOpenPalette: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ systemStable, onOpenPalette }) => {
  const location = useLocation();

  const navLinks = [
    { label: 'Identity', path: '/core' },
    { label: 'Neural_Net', path: '/lab' },
    { label: 'Agents', path: '/agents' },
    { label: 'Archive', path: '/vault' },
    { label: 'Logs', path: '/logs' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-primary/10 bg-background-dark/80 backdrop-blur-md px-8 py-4 flex justify-between items-center h-16">
      <div className="flex items-center space-x-3">
        <Link to="/" className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_15px_rgba(0,246,255,0.4)]">
          <span className="text-void-black font-mono font-bold text-xl">F</span>
        </Link>
        <span className="font-terminal text-lg tracking-tighter text-primary glow-text">FAFVERSE_CORE v4.0.1</span>
      </div>
      
      <div className="flex items-center space-x-8 font-terminal text-xs uppercase tracking-widest">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`transition-all duration-300 ${
              location.pathname === link.path 
                ? 'text-primary border-b border-primary/50 pb-1' 
                : 'text-slate-400 hover:text-primary'
            }`}
          >
            {link.label}
          </Link>
        ))}
        <div className="h-4 w-px bg-primary/20"></div>
        <span className="text-primary/50">SYSTEM_STABLE: {systemStable}%</span>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={onOpenPalette}
          className="group relative flex items-center justify-center w-10 h-10 border border-primary/20 bg-primary/5 rounded-md text-primary/60 hover:text-primary hover:border-primary transition-all duration-300 active:scale-95 overflow-hidden"
          title="Command Palette (Ctrl+K)"
        >
          <span className="material-icons-round text-xl z-10">terminal</span>
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary rotate-45 transform translate-x-1 translate-y-1 opacity-40"></div>
        </button>

        <button className="text-primary/60 hover:text-primary transition-colors flex items-center">
          <span className="material-icons-round">notifications</span>
        </button>
        
        <div className="w-8 h-8 rounded-full border border-primary/40 bg-primary/10 flex items-center justify-center overflow-hidden ring-1 ring-primary/20 ring-offset-2 ring-offset-background-dark hover:ring-primary/50 transition-all cursor-pointer">
          <img 
            className="w-full h-full object-cover grayscale brightness-125 hover:grayscale-0 transition-all" 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User" 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
