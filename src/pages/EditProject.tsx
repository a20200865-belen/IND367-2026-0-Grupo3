import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, Calendar } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export const EditProject: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [hasChanges, setHasChanges] = useState(false);

  // Mock data for the specific project to be edited
  const project = {
    name: 'Mesa de Centro Minimalista',
    client: 'Sara Robles',
    paymentMethod: 'Transferencia Bancaria',
    deliveryDate: '2026-03-23',
    address: 'Av. Las Flores 456, Miraflores',
    reference: 'Frente al parque Kennedy',
  };

  const handleBack = () => {
    if (hasChanges) {
      if (window.confirm('No se están guardando sus cambios realizados. ¿Desea salir?')) {
        navigate(`/projects/${id}`);
      }
    } else {
      navigate(`/projects/${id}`);
    }
  };

  return (
    <Layout title="Editar Proyecto">
      <div className="px-8 py-6 space-y-6 pb-12">
        <button 
          onClick={handleBack}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card mb-2"
        >
          <ChevronLeft className="w-6 h-6 text-brand-text" />
        </button>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Nombre del proyecto</label>
          <input 
            type="text" 
            defaultValue={project.name}
            onChange={() => setHasChanges(true)}
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Nombre del cliente</label>
          <input 
            type="text" 
            defaultValue={project.client}
            onChange={() => setHasChanges(true)}
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Método de pago</label>
          <input 
            type="text" 
            defaultValue={project.paymentMethod}
            onChange={() => setHasChanges(true)}
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Fecha de entrega</label>
          <div className="flex items-center gap-3 w-full">
            <div className="bg-white p-3 rounded-xl shadow-card flex-shrink-0">
              <Calendar className="w-6 h-6 text-brand-accent-red" />
            </div>
            <input 
              type="date" 
              defaultValue={project.deliveryDate}
              onChange={() => setHasChanges(true)}
              className="flex-1 min-w-0 bg-white rounded-2xl py-4 px-4 text-lg shadow-card focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Dirección de envío</label>
          <input 
            type="text" 
            defaultValue={project.address}
            onChange={() => setHasChanges(true)}
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Referencia de envío</label>
          <input 
            type="text" 
            defaultValue={project.reference}
            onChange={() => setHasChanges(true)}
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Presupuesto</label>
          <button 
            onClick={() => navigate(`/projects/${id}/budget/edit`)}
            className="w-full bg-brand-primary/50 text-white py-4 rounded-2xl text-xl shadow-card"
          >
            Editar presupuesto
          </button>
        </div>

        <div className="pt-8">
          <button 
            onClick={() => { setHasChanges(false); navigate(`/projects/${id}`, { replace: true }); }}
            className="w-full bg-brand-primary text-white py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </Layout>
  );
};
