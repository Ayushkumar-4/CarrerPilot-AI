import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, MessageSquare, MonitorPlay, Map, Settings, LogOut, Rocket } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Resume Analyzer', path: '/resume', icon: <FileText size={18} /> },
    { name: 'AI Chat', path: '/chat', icon: <MessageSquare size={18} /> },
    { name: 'Mock Interview', path: '/interview', icon: <MonitorPlay size={18} /> },
    { name: 'Roadmap', path: '/roadmap', icon: <Map size={18} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border h-full flex flex-col p-4 relative z-20">
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <div className="p-1.5 bg-brand-500 rounded-md">
          <Rocket size={18} className="text-white" />
        </div>
        <h1 className="text-lg font-semibold tracking-tight text-foreground">AscendAI</h1>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition-all text-sm font-medium ${
                isActive 
                  ? 'bg-secondary text-foreground' 
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-4 mt-auto border-t border-border">
         <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all text-sm font-medium">
           <LogOut size={18} />
           <span>Logout</span>
         </button>
      </div>
    </aside>
  );
}
