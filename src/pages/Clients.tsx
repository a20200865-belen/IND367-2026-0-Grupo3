import React from 'react';
import { Layout } from '../components/Layout';
import { Users, Plus, Search, ChevronRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const Clients: React.FC = () => {
  const navigate = useNavigate();
  const clients = [
    { id: '1', name: 'Sara Robles', projects: 2, lastProject: 'Mesa de Centro' },
    { id: '2', name: 'Sebastian Jeri', projects: 1, lastProject: 'Aparador Mid-Century' },
    { id: '3', name: 'Maria Garcia', projects: 3, lastProject: 'Estantería' },
  ];

  return (
    <Layout title="Clientes">
      <div className="px-6 py-6 space-y-6 pb-24">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/40" />
          <input 
            type="text" 
            placeholder="Buscar cliente..."
            className="w-full bg-white border border-brand-text/10 rounded-2xl py-4 pl-12 pr-4 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
          />
        </div>

        <div className="space-y-4">
          {clients.map((client) => (
            <div 
              key={client.id} 
              onClick={() => navigate(`/clients/${client.id}/projects`)}
              className="bg-white rounded-[24px] p-5 shadow-card flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                  <Users className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-text">{client.name}</h3>
                  <p className="text-sm text-brand-text/60">{client.projects} proyectos • {client.lastProject}</p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-brand-text/20" />
            </div>
          ))}
        </div>

        <button className="w-full bg-brand-primary text-white py-5 rounded-full text-xl font-bold shadow-card flex items-center justify-center gap-3 active:scale-95 transition-all">
          <Plus className="w-6 h-6" />
          Nuevo Cliente
        </button>
      </div>
    </Layout>
  );
};
