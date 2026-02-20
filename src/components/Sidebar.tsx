import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  User, 
  Briefcase, 
  Users, 
  LogOut, 
  ChevronRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'account', label: 'Mi cuenta', icon: User, path: '/account' },
    { id: 'projects', label: 'Proyectos', icon: Briefcase, path: '/projects' },
    { id: 'clients', label: 'Clientes', icon: Users, path: '/clients' },
    { id: 'logout', label: 'Cerrar sesión', icon: LogOut, path: '/login' },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-3/4 max-w-xs bg-[#C9B7B5] z-50 flex flex-col shadow-2xl"
          >
            <div className="p-6 flex items-center gap-4 border-b border-white/20">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" 
                  alt="Jorge"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Jorge</h2>
                <button 
                  onClick={() => handleNavigate('/account/edit')}
                  className="text-xs text-white/70 hover:text-white flex items-center"
                >
                  Editar mi perfil <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <nav className="flex-1 py-6">
              <ul className="space-y-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => handleNavigate(item.path)}
                        className={cn(
                          "w-full flex items-center gap-4 px-6 py-4 text-xl transition-colors text-left",
                          isActive 
                            ? "bg-white/20 text-white font-semibold" 
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <item.icon className="w-6 h-6" />
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
