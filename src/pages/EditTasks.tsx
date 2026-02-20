import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, Plus, Trash2, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EditTasks: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    { id: '1', name: 'Corte y Armado', time: '25 hr' },
    { id: '2', name: 'Lijado', time: '18 hr' },
    { id: '3', name: 'Pintado', time: '8 hr' },
    { id: '4', name: 'Entrega', time: '2 hr' },
  ]);

  const addTask = () => {
    const newId = (tasks.length + 1).toString();
    setTasks([...tasks, { id: newId, name: '', time: '' }]);
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const updateTask = (id: string, field: 'name' | 'time', value: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  return (
    <Layout title="Editar Tareas">
      <div className="px-6 py-6 space-y-6 pb-24">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
          <h2 className="text-2xl font-bold text-brand-text">Gestionar Tareas</h2>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white rounded-2xl p-4 shadow-card space-y-3">
              <div className="flex gap-3">
                <div className="flex-1 space-y-1">
                  <label className="text-xs font-black text-brand-text/40 uppercase tracking-widest">Nombre de tarea</label>
                  <input 
                    type="text" 
                    value={task.name}
                    onChange={(e) => updateTask(task.id, 'name', e.target.value)}
                    placeholder="Ej: Barnizado"
                    className="w-full bg-brand-bg/50 rounded-xl py-2 px-4 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
                <div className="w-24 space-y-1">
                  <label className="text-xs font-black text-brand-text/40 uppercase tracking-widest">Tiempo</label>
                  <input 
                    type="text" 
                    value={task.time}
                    onChange={(e) => updateTask(task.id, 'time', e.target.value)}
                    placeholder="Ej: 5 hr"
                    className="w-full bg-brand-bg/50 rounded-xl py-2 px-4 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
                <button 
                  onClick={() => removeTask(task.id)}
                  className="self-end p-2 text-brand-accent-red hover:bg-brand-accent-red/10 rounded-full transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          <button 
            onClick={addTask}
            className="w-full py-4 border-2 border-dashed border-brand-text/10 rounded-2xl flex items-center justify-center gap-2 text-brand-text/40 hover:bg-brand-text/5 transition-colors font-bold"
          >
            <Plus className="w-5 h-5" />
            Agregar nueva tarea
          </button>
        </div>

        <div className="pt-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-full bg-brand-primary text-white py-5 rounded-full text-xl font-bold shadow-card flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            <Save className="w-6 h-6" />
            Guardar cambios
          </button>
        </div>
      </div>
    </Layout>
  );
};
