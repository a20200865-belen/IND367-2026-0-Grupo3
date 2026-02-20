import React, { useState } from 'react';
import { Menu, Hammer } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Inicio' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-brand-bg sticky top-0 z-30 relative">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 -ml-2 text-brand-text hover:bg-black/5 rounded-full transition-colors z-10"
        >
          <Menu className="w-8 h-8" />
        </button>
        
        <h1 className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold text-brand-text whitespace-nowrap pointer-events-none">
          {title}
        </h1>
        
        <button 
          onClick={() => navigate('/home')}
          className="p-2 -mr-2 text-brand-text hover:bg-black/5 rounded-full transition-colors z-10"
        >
          <Hammer className="w-8 h-8" />
        </button>
      </header>
      
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
};

export const Layout: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-brand-bg relative overflow-x-hidden shadow-2xl">
      <Header title={title} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
