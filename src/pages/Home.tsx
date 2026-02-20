import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Search, Star, Clock, History } from 'lucide-react';
import { clsx } from 'clsx';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  name: string;
  date: string;
  status: 'Atendido' | 'En espera' | 'Entregado';
  image: string;
  isFavorite: boolean;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Aparador Mid-Century',
    date: '13 Feb 2026',
    status: 'Atendido',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Mesa de Comedor',
    date: '12 Feb 2026',
    status: 'En espera',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=400',
    isFavorite: false,
  },
  {
    id: '3',
    name: 'Estantería Minimalista',
    date: '09 Feb 2026',
    status: 'Entregado',
    image: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=400',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Escritorio de Roble',
    date: '13 Feb 2026',
    status: 'Entregado',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=400',
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Cama King Size',
    date: '12 Feb 2026',
    status: 'Entregado',
    image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=400',
    isFavorite: true,
  }
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Recientes' | 'Favoritos'>('Recientes');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = MOCK_PROJECTS.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'Favoritos') return matchesSearch && project.isFavorite;
    return matchesSearch;
  });

  const displayProjects = activeTab === 'Recientes' ? filteredProjects.slice(0, 3) : filteredProjects;

  return (
    <Layout title="Inicio">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center mb-6 gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-3xl font-bold text-brand-text truncate">Hola Jorge,</h2>
            <p className="text-lg text-brand-text/60 mt-1 leading-tight">aquí estamos listos para la chamba</p>
          </div>
          <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-card flex-shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Jorge"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mb-8 text-center">
          <p className="font-serif italic text-2xl text-brand-text opacity-80">
            “Detalles que dan forma a la obra..”
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-text-muted" />
          <input 
            type="text" 
            placeholder="Busca tus proyectos"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white rounded-full py-3 pl-12 pr-6 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
          />
        </div>

        <div className="flex border-b border-brand-text/10 mb-8">
          {['Recientes', 'Favoritos'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={clsx(
                "flex-1 py-4 text-xl font-bold transition-all relative",
                activeTab === tab ? "text-brand-text" : "text-brand-text/40"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1.5 bg-brand-primary mx-4 rounded-t-full" 
                />
              )}
            </button>
          ))}
        </div>

        <div className="space-y-5 pb-16">
          {displayProjects.map((project) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={project.id} 
              onClick={() => navigate('/progress')}
              className="bg-white rounded-[32px] p-4 shadow-card flex gap-4 relative cursor-pointer active:scale-95 transition-all overflow-hidden"
            >
              <div className="w-28 h-24 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-brand-text leading-tight truncate">{project.name}</h3>
                  <p className="text-xs text-brand-text/50 font-medium mt-1">Fecha: {project.date}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className={clsx(
                    "px-3 py-1 rounded-full text-white text-[10px] font-bold shadow-sm whitespace-nowrap",
                    project.status === 'Atendido' && "bg-brand-accent-blue",
                    project.status === 'En espera' && "bg-brand-accent-red",
                    project.status === 'Entregado' && "bg-brand-accent-green"
                  )}>
                    {project.status}
                  </span>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-brand-text/40 uppercase font-black tracking-tighter">Detalles</span>
                    <div className={clsx(
                      "w-5 h-5 rounded-full border-2 border-white shadow-sm",
                      project.status === 'Atendido' && "bg-brand-accent-blue",
                      project.status === 'En espera' && "bg-brand-accent-red",
                      project.status === 'Entregado' && "bg-brand-accent-green"
                    )} />
                  </div>
                </div>
              </div>
              <div className="absolute top-3 right-3">
                <Star className={clsx(
                  "w-4 h-4 drop-shadow-sm transition-colors",
                  project.isFavorite ? "text-yellow-500 fill-current" : "text-brand-text/20"
                )} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};
