import React from 'react';
import { 
  Box, 
  LayoutDashboard, 
  Layers, 
  Settings, 
  Github, 
  Bell, 
  Menu,
  Maximize
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useReactFlow } from 'reactflow';

export const Sidebar = () => {
  return (
    <div className="hidden md:flex flex-col w-16 border-r border-border bg-card items-center py-4 gap-6 z-20">
      <div className="p-2 bg-primary rounded-md text-primary-foreground">
        <Box size={24} />
      </div>
      <nav className="flex flex-col gap-4 w-full items-center">
        <NavItem icon={<LayoutDashboard size={20} />} active />
        <NavItem icon={<Layers size={20} />} />
        <NavItem icon={<Settings size={20} />} />
      </nav>
      <div className="mt-auto flex flex-col gap-4 mb-4">
        <NavItem icon={<Github size={20} />} />
      </div>
    </div>
  );
};

const NavItem = ({ icon, active }: { icon: React.ReactNode; active?: boolean }) => (
  <button
    className={`p-3 rounded-xl transition-colors ${
      active
        ? 'bg-accent text-white'
        : 'text-muted-foreground hover:bg-muted hover:text-white'
    }`}
  >
    {icon}
  </button>
);

export const TopBar = () => {
  const { setMobilePanelOpen } = useStore();
  const { fitView } = useReactFlow();

  return (
    <header className="h-14 border-b border-border bg-background flex items-center px-4 justify-between z-10">
      <div className="flex items-center gap-3">
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobilePanelOpen(true)}
          className="md:hidden p-2 text-muted-foreground hover:text-white"
        >
          <Menu size={20} />
        </button>
        <span className="font-semibold text-lg tracking-tight">FlowBuilder</span>
        <span className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground hidden sm:inline-block">
          v1.0.2
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
            onClick={() => fitView({ duration: 800 })}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-white hover:bg-muted rounded-md transition-colors"
        >
            <Maximize size={14} />
            Fit View
        </button>
        <div className="h-4 w-[1px] bg-border mx-1 hidden sm:block" />
        <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
          <Bell size={18} />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 border border-white/10" />
      </div>
    </header>
  );
};