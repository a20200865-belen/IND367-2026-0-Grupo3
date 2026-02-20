import React from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, Edit2, Calendar, MapPin, CreditCard, FileText } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export const ProjectDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock data for the specific project
  const project = {
    name: 'Mesa de Centro Minimalista',
    client: 'Sara Robles',
    paymentMethod: 'Transferencia Bancaria',
    deliveryDate: '23/03/2026',
    address: 'Av. Las Flores 456, Miraflores',
    reference: 'Frente al parque Kennedy',
    budget: 'S/ 450.00'
  };

  return (
    <Layout title="Detalle del Proyecto">
      <div className="px-8 py-6 space-y-6 pb-24">
        <div className="flex justify-between items-center mb-4">
          <button 
            onClick={() => navigate('/projects')}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
          <button 
            onClick={() => navigate(`/projects/${id}/edit`)}
            className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-full shadow-card font-bold"
          >
            <Edit2 className="w-4 h-4" />
            Editar
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Nombre del proyecto</label>
            <div className="bg-white rounded-2xl py-4 px-6 text-xl font-bold text-brand-text shadow-card">
              {project.name}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Nombre del cliente</label>
            <div className="bg-white rounded-2xl py-4 px-6 text-xl font-bold text-brand-text shadow-card">
              {project.client}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Método de pago</label>
            <div className="flex items-center gap-4 bg-white rounded-2xl py-4 px-6 shadow-card">
              <CreditCard className="w-6 h-6 text-brand-primary" />
              <span className="text-xl font-bold text-brand-text">{project.paymentMethod}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Fecha de entrega</label>
            <div className="flex items-center gap-4 bg-white rounded-2xl py-4 px-6 shadow-card">
              <Calendar className="w-6 h-6 text-brand-accent-red" />
              <span className="text-xl font-bold text-brand-text">{project.deliveryDate}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Dirección de envío</label>
            <div className="flex items-center gap-4 bg-white rounded-2xl py-4 px-6 shadow-card">
              <MapPin className="w-6 h-6 text-brand-accent-blue" />
              <span className="text-xl font-bold text-brand-text">{project.address}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Referencia de envío</label>
            <div className="bg-white rounded-2xl py-4 px-6 text-xl font-bold text-brand-text shadow-card">
              {project.reference}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Presupuesto</label>
            <button 
              onClick={() => navigate(`/projects/${id}/budget`)}
              className="w-full bg-brand-primary/10 border-2 border-dashed border-brand-primary/30 text-brand-primary py-5 rounded-2xl flex items-center justify-center gap-3 shadow-sm active:scale-95 transition-all"
            >
              <FileText className="w-6 h-6" />
              <span className="text-xl font-bold">Ver presupuesto: {project.budget}</span>
            </button>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <button 
            onClick={() => navigate('/progress')}
            className="w-full bg-brand-primary text-white py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Ver progreso de obra
          </button>
          <button 
            onClick={() => navigate('/report')}
            className="w-full bg-white text-brand-text border-2 border-brand-text/5 py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Ver reporte
          </button>
        </div>
      </div>
    </Layout>
  );
};
