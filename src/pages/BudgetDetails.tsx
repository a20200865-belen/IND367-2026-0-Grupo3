import React from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, Package, Clock, Edit2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export const BudgetDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const budgetData = {
    projectName: 'Mesa de Centro Minimalista',
    items: [
      { name: 'Madera de Roble', qty: '3 m', unitPrice: 50, total: 150 },
      { name: 'Resina Epóxica', qty: '0.5 kg', unitPrice: 60, total: 30 },
      { name: 'Tornillos', qty: '12 und', unitPrice: 15, total: 180 },
    ],
    labor: {
      description: 'Tiempo de elaboración (5 días)',
      total: 90
    },
    grandTotal: 450.00
  };

  return (
    <Layout title="Presupuesto">
      <div className="px-6 py-6 space-y-8 pb-24">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
            >
              <ChevronLeft className="w-6 h-6 text-brand-text" />
            </button>
            <h2 className="text-2xl font-bold text-brand-text">Detalle de Costos</h2>
          </div>
          <button 
            onClick={() => navigate(`/projects/${id}/budget/edit`)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card text-brand-primary"
          >
            <Edit2 className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white rounded-[32px] p-8 shadow-card space-y-6">
          <div className="space-y-1">
            <p className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Proyecto</p>
            <h3 className="text-2xl font-bold text-brand-text">{budgetData.projectName}</h3>
          </div>

          <div className="h-px bg-brand-text/5" />

          <div className="space-y-6">
            <div className="flex items-center gap-3 text-brand-primary">
              <Package className="w-6 h-6" />
              <h4 className="text-xl font-bold">Materiales y Equipos</h4>
            </div>
            
            <div className="space-y-4">
              {budgetData.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-bold text-brand-text">{item.name}</p>
                    <p className="text-sm text-brand-text/50">{item.qty} x S/ {item.unitPrice.toFixed(2)}</p>
                  </div>
                  <p className="text-xl font-bold text-brand-text">S/ {item.total.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-brand-text/5" />

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-brand-primary">
              <Clock className="w-6 h-6" />
              <h4 className="text-xl font-bold">Mano de Obra</h4>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-lg font-medium text-brand-text">{budgetData.labor.description}</p>
              <p className="text-xl font-bold text-brand-text">S/ {budgetData.labor.total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-primary text-white rounded-[40px] p-8 shadow-2xl text-center space-y-2">
          <div className="flex items-center justify-center gap-2 opacity-80">
            <span className="text-lg font-bold uppercase tracking-widest">Total Presupuestado</span>
          </div>
          <p className="text-5xl font-black">S/ {budgetData.grandTotal.toFixed(2)}</p>
        </div>

        <div className="pt-4">
          <button 
            onClick={() => navigate('/report')}
            className="w-full bg-white text-brand-text py-5 rounded-full text-xl font-bold shadow-card flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            Ver Reporte Completo
          </button>
        </div>
      </div>
    </Layout>
  );
};
