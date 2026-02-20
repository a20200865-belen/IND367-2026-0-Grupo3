import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Search, Plus, Minus, ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export const EditBudget: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock data for the budget being edited
  const [items, setItems] = useState([
    { id: '1', name: 'Madera de Roble', price: 50, unit: 'm', qty: 3 },
    { id: '2', name: 'Resina Epóxica', price: 60, unit: 'kg', qty: 0.5 },
    { id: '3', name: 'Tornillos', price: 15, unit: 'und', qty: 12 },
  ]);
  const [laborDays, setLaborDays] = useState(5);
  const [laborUnit, setLaborUnit] = useState('días');
  const [showDropdown, setShowDropdown] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const total = items.reduce((acc, item) => acc + (item.price * item.qty), 0) + 150; // + labor

  const handleBack = () => {
    if (hasChanges) {
      if (window.confirm('No se están guardando sus cambios realizados. ¿Desea salir?')) {
        navigate(`/projects/${id}/edit`);
      }
    } else {
      navigate(`/projects/${id}/edit`);
    }
  };

  const addItem = (name: string) => {
    const newItem = {
      id: Date.now().toString(),
      name,
      price: 0,
      unit: 'und',
      qty: 1
    };
    setItems([...items, newItem]);
    setShowDropdown(false);
    setHasChanges(true);
  };

  const updateQty = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
    ));
    setHasChanges(true);
  };

  return (
    <Layout title="Editar Presupuesto">
      <div className="px-6 py-6 space-y-8 pb-12">
        <button 
          onClick={handleBack}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card mb-2"
        >
          <ChevronLeft className="w-6 h-6 text-brand-text" />
        </button>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-brand-text">Detalle del Proyecto</h3>
          <div className="bg-white rounded-2xl py-4 px-6 text-lg shadow-card text-brand-text">
            Mesa de Centro Minimalista
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-brand-text">Materiales y Equipos</h3>
          <div className="bg-white rounded-2xl shadow-card overflow-visible">
            <div className="p-4 border-b border-brand-text/5 relative">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-text-muted" />
              <input 
                type="text" 
                placeholder="Buscar materiales, equipos..."
                onFocus={() => setShowDropdown(true)}
                className="w-full bg-transparent pl-12 pr-4 py-2 text-lg focus:outline-none"
              />
              
              {showDropdown && (
                <div className="absolute left-0 right-0 top-full bg-white z-50 shadow-2xl border-t border-brand-text/5 max-h-60 overflow-y-auto rounded-b-2xl">
                  {['Madera de Roble', 'Madera de Pino', 'Madera de Cedro', 'Madera de Álamo', 'Madera de Ébano', 'Madera de Abedul'].map((m) => (
                    <div 
                      key={m} 
                      onClick={() => addItem(m)}
                      className="px-8 py-3 flex items-center gap-4 hover:bg-black/5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-5 h-5 text-brand-primary" />
                      <span className="text-lg text-brand-text">{m}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="divide-y divide-brand-text/5">
              {items.map((item) => (
                <div key={item.id} className="p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-brand-text">{item.name}</p>
                    <div className="text-sm font-bold text-brand-text-muted">S/ {item.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 bg-black/5 px-3 py-1 rounded-xl">
                      <span className="text-sm font-bold text-brand-text/60">Unidad:</span>
                      <select 
                        className="bg-transparent font-bold text-brand-text focus:outline-none"
                        defaultValue={item.unit}
                        onChange={() => setHasChanges(true)}
                      >
                        <option value="m">m</option>
                        <option value="kg">kg</option>
                        <option value="und">und</option>
                        <option value="lt">lt</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 rounded-full border border-brand-text/20 flex items-center justify-center text-brand-text/40 active:scale-90 transition-transform"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-xl font-bold w-6 text-center">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 rounded-full border border-brand-text/20 flex items-center justify-center text-brand-text/40 active:scale-90 transition-transform"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-brand-text">Mano de obra</h3>
          <div className="bg-white rounded-2xl p-6 shadow-card flex items-center justify-between">
            <p className="text-lg text-brand-text flex-1">Tiempo de elaboración del proyecto</p>
            <div className="flex items-center gap-4">
              <div className="bg-black/5 px-4 py-1 rounded-lg text-lg">
                <select 
                  className="bg-transparent font-bold text-brand-text focus:outline-none"
                  value={laborUnit}
                  onChange={(e) => { setLaborUnit(e.target.value); setHasChanges(true); }}
                >
                  <option value="días">días</option>
                  <option value="semana">semana</option>
                  <option value="mes">mes</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => { setLaborDays(Math.max(0, laborDays - 1)); setHasChanges(true); }}
                  className="w-8 h-8 rounded-full border border-brand-text/20 flex items-center justify-center text-brand-text/40 active:scale-90 transition-transform"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-bold w-6 text-center">{laborDays}</span>
                <button 
                  onClick={() => { setLaborDays(laborDays + 1); setHasChanges(true); }}
                  className="w-8 h-8 rounded-full border border-brand-text/20 flex items-center justify-center text-brand-text/40 active:scale-90 transition-transform"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 text-center space-y-1">
          <h2 className="text-sm font-black text-brand-text opacity-40 uppercase tracking-widest">Resumen total</h2>
          <p className="text-6xl font-black text-brand-text">S/ {total.toFixed(2)}</p>
        </div>

        <div className="pt-8">
          <button 
            onClick={() => { setHasChanges(false); navigate(`/projects/${id}/budget`, { replace: true }); }}
            className="w-full bg-brand-primary text-white py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </Layout>
  );
};
