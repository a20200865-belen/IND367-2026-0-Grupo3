import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ChevronLeft, Briefcase, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export const ClientProjects: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for clients and their projects
  const clients = [
    { id: '1', name: 'Sara Robles' },
    { id: '2', name: 'Sebastian Jeri' },
    { id: '3', name: 'Maria Garcia' },
  ];

  const projects = [
    { id: '1', clientId: '1', name: 'Mesa de Centro', status: 'Atendido', date: '13 Feb 2026', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400' },
    { id: '2', clientId: '2', name: 'Aparador Mid-Century', status: 'Atendido', date: '13 Feb 2026', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400' },
    { id: '3', clientId: '1', name: 'Silla de Comedor', status: 'Entregado', date: '10 Feb 2026', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=400' },
    { id: '4', clientId: '3', name: 'Estantería', status: 'En espera', date: '09 Feb 2026', image: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=400' },
  ];

  const client = clients.find(c => c.id === id);
  const clientProjects = projects.filter(p => p.clientId === id);

  return (
    <Layout title="Proyectos del Cliente">
      <div className="px-6 py-6 space-y-6 pb-24">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-brand-text">{client?.name}</h2>
            <p className="text-sm text-brand-text/60">{clientProjects.length} proyectos asignados</p>
          </div>
        </div>

        <div className="space-y-4">
          {clientProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => navigate(`/projects/${project.id}`)}
              className="bg-white rounded-[24px] p-4 shadow-card flex gap-4 relative cursor-pointer active:scale-95 transition-all overflow-hidden"
            >
              <div className="w-24 h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-brand-text leading-tight truncate">{project.name}</h3>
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
                </div>
              </div>
              <div className="flex items-center">
                <ChevronRight className="w-5 h-5 text-brand-text/20" />
              </div>
            </div>
          ))}
          
          {clientProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-brand-text/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-brand-text/20" />
              </div>
              <p className="text-brand-text/40 font-medium">No hay proyectos asignados</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
