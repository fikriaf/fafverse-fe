
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: 'grid_view', path: '/core', label: 'Dashboard' },
    { icon: 'science', path: '/lab', label: 'Experiments' },
    { icon: 'psychology', path: '/agents', label: 'Agents' },
    { icon: 'check_circle', path: '/tasks', label: 'Tasks' },
    { icon: 'how_to_vote', path: '/proposals', label: 'Proposals' },
    { icon: 'auto_stories', path: '/logs', label: 'Logs' },
    { icon: 'storage', path: '/vault', label: 'Vault' },
  ];

  return (
    <aside className="w-16 border-r border-primary/10 bg-void-black/80 backdrop-blur-md flex flex-col items-center py-8 gap-8">
      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `group relative flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-300 ${
              isActive 
                ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(0,246,255,0.3)]' 
                : 'border-transparent text-slate-500 hover:text-primary hover:border-primary/40'
            }`
          }
          title={item.label}
        >
          <span className="material-icons-round">{item.icon}</span>
          <div className="absolute left-full ml-4 px-2 py-1 bg-void-black border border-primary/30 rounded text-[10px] font-terminal text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            {item.label}
          </div>
        </NavLink>
      ))}
      <div className="mt-auto">
        <button className="text-accent-magenta hover:scale-110 transition-transform">
          <span className="material-icons-round">power_settings_new</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
