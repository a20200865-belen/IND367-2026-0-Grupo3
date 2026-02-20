import React, { useState, useRef, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Plus, Calendar, Search, ListFilter, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';

const MOCK_PROJECTS = [
  { id: '1', name: 'Mesa de Centro Minimalista', date: '23/03', client: 'Sara Robles', timestamp: 1711152000000 },
  { id: '2', name: 'Mueble de Mesa de Sala', date: '15/03', client: 'Mario Gomez', timestamp: 1710460800000 },
  { id: '3', name: 'Juego de Sala de TV', date: '30/03', client: 'Roberto Quispe', timestamp: 1711756800000 },
  { id: '4', name: 'Reparacion Mesa de Comedor', date: '12/03', client: 'Maria Jimenez', timestamp: 1710201600000 },
  { id: '5', name: 'Aparador Mid-Century', date: '9/03', client: 'Sebastian Jeri', timestamp: 1709942400000 },
];

export const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'alpha' | 'date'>('recent');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProjects = MOCK_PROJECTS
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.client.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'recent') return b.timestamp - a.timestamp;
      if (sortBy === 'alpha') return a.name.localeCompare(b.name);
      if (sortBy === 'date') return a.date.localeCompare(b.date);
      return 0;
    });

  return (
    <Layout title="Proyectos">
      <div className="px-6 py-6 space-y-6 pb-24">
        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/40" />
            <input 
              type="text" 
              placeholder="Buscar proyectos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-brand-text/10 rounded-2xl py-4 pl-12 pr-4 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
          
          <div className="relative" ref={sortMenuRef}>
            <button 
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="p-4 bg-white border border-brand-text/10 rounded-2xl shadow-sm text-brand-text/60 hover:text-brand-primary transition-colors"
            >
              <ListFilter className="w-6 h-6" />
            </button>
            
            {showSortMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-brand-text/5 z-50 overflow-hidden py-2">
                <button 
                  onClick={() => { setSortBy('recent'); setShowSortMenu(false); }}
                  className={clsx("w-full px-6 py-3 text-left text-sm font-bold transition-colors", sortBy === 'recent' ? "text-brand-primary bg-brand-primary/5" : "text-brand-text/60 hover:bg-black/5")}
                >
                  Ordenar por recientes
                </button>
                <button 
                  onClick={() => { setSortBy('alpha'); setShowSortMenu(false); }}
                  className={clsx("w-full px-6 py-3 text-left text-sm font-bold transition-colors", sortBy === 'alpha' ? "text-brand-primary bg-brand-primary/5" : "text-brand-text/60 hover:bg-black/5")}
                >
                  Ordenar por nombre
                </button>
                <button 
                  onClick={() => { setSortBy('date'); setShowSortMenu(false); }}
                  className={clsx("w-full px-6 py-3 text-left text-sm font-bold transition-colors", sortBy === 'date' ? "text-brand-primary bg-brand-primary/5" : "text-brand-text/60 hover:bg-black/5")}
                >
                  Ordenar por fecha
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => navigate(`/projects/${project.id}`)}
              className="bg-white rounded-xl p-6 shadow-card cursor-pointer active:scale-95 transition-transform"
            >
              <h3 className="text-xl font-bold text-brand-text mb-2">{project.name}</h3>
              <div className="space-y-1">
                <p className="text-sm text-brand-text">Fecha: {project.date}</p>
                <p className="text-sm text-brand-text">Cliente: {project.client}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={() => navigate('/projects/new')}
        className="fixed bottom-10 right-10 w-20 h-20 bg-brand-primary/50 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-brand-primary/70 transition-colors active:scale-90"
      >
        <Plus className="w-12 h-12" />
      </button>
    </Layout>
  );
};

export const NewProject: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Nuevo Proyecto">
      <div className="px-8 py-6 space-y-6 pb-12">
        <button 
          onClick={() => navigate('/projects/3')}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card mb-2"
        >
          <ChevronLeft className="w-6 h-6 text-brand-text" />
        </button>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Nombre del proyecto</label>
          <input 
            type="text" 
            placeholder="Ingresa nombre del proyecto"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Nombre del cliente</label>
          <input 
            type="text" 
            placeholder="Ingresa nombre del cliente"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Método de pago</label>
          <input 
            type="text" 
            placeholder="Ej: Efectivo, Transferencia"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Fecha de entrega</label>
          <div className="flex items-center gap-3 w-full relative">
            <div className="bg-white p-3 rounded-xl shadow-card flex-shrink-0">
              <Calendar className="w-6 h-6 text-brand-accent-red" />
            </div>
            <input 
              type="date" 
              className="flex-1 min-w-0 bg-white rounded-2xl py-4 px-4 text-lg shadow-card focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Dirección de envío</label>
          <input 
            type="text" 
            placeholder="Ingrese la dirección"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Referencia de envío</label>
          <input 
            type="text" 
            placeholder="Ingrese una referencia"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Presupuesto</label>
          <button 
            onClick={() => navigate('/projects/budget')}
            className="w-full bg-brand-primary/50 text-white py-4 rounded-2xl text-xl shadow-card"
          >
            Crear nuevo presupuesto
          </button>
        </div>

        <div className="pt-8">
          <button 
            onClick={() => navigate('/projects')}
            className="w-full bg-brand-primary text-white py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Crear nuevo proyecto
          </button>
        </div>
      </div>
    </Layout>
  );
};
