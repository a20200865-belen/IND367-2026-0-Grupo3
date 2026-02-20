import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Plus, Check, ArrowRight, ChevronLeft, Edit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';

export const Progress: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    { id: '1', name: 'Corte y Armado', status: 'completed', time: '25 hr', images: 2 },
    { id: '2', name: 'Lijado', status: 'completed', time: '18 hr', images: 2 },
    { id: '3', name: 'Pintado', status: 'pending', time: '8 hr', images: 1 },
    { id: '4', name: 'Entrega', status: 'pending', time: '2 hr', images: 0 },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
        : task
    ));
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const progressPercentage = Math.round((completedCount / tasks.length) * 100);

  const [messages, setMessages] = useState<{ id: number, text: string, image?: string, sender: 'me' | 'client' }[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleSendMessage = () => {
    if (!inputText.trim() && !selectedImage) return;

    const newMessage = {
      id: Date.now(),
      text: inputText,
      image: selectedImage || undefined,
      sender: 'me' as const
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    setSelectedImage(null);

    // Simulate client response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: '¡Recibido! Gracias por el avance.',
        sender: 'client'
      }]);
    }, 1000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <Layout title="Progreso">
      <div className="px-6 py-6 space-y-6 pb-12">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-card">
          <h2 className="text-2xl font-bold text-brand-text mb-4">Aparador Mid-Century</h2>
          
          <div className="space-y-3">
            <p className="text-base font-bold text-brand-text/60 uppercase tracking-widest">Porcentaje de avance</p>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-4 bg-brand-primary/20 rounded-full relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 bg-brand-primary/50 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-brand-primary/20 transition-all duration-500" style={{ left: `${progressPercentage}%` }} />
              </div>
              <span className="text-2xl font-black text-brand-accent-red w-16 text-right">{progressPercentage}%</span>
            </div>
          </div>

          <div className="mt-6 space-y-1">
            <p className="text-sm text-brand-text font-semibold">Cliente: Sebastian Jeri</p>
            <p className="text-sm text-brand-text font-semibold">Fecha estimada: Lunes, 23 Marzo 2026</p>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-card space-y-4">
          <h3 className="text-xl font-bold text-brand-text">Chat con cliente</h3>
          
          {messages.length > 0 && (
            <div className="space-y-3 max-h-60 overflow-y-auto p-2 bg-brand-bg/30 rounded-2xl">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={clsx(
                    "flex flex-col max-w-[80%] space-y-1",
                    msg.sender === 'me' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={clsx(
                    "p-3 rounded-2xl text-sm font-medium shadow-sm",
                    msg.sender === 'me' ? "bg-brand-primary text-white rounded-tr-none" : "bg-white text-brand-text rounded-tl-none"
                  )}>
                    {msg.image && (
                      <img src={msg.image} alt="Sent" className="w-full rounded-lg mb-2 max-h-40 object-cover" />
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedImage && (
            <div className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-brand-primary shadow-sm">
              <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-1 right-1 bg-brand-accent-red text-white rounded-full p-0.5"
              >
                <Check className="w-3 h-3 rotate-45" />
              </button>
            </div>
          )}

          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe un mensaje"
                className="w-full bg-white border border-brand-text/10 rounded-xl py-3 px-5 text-base pr-12"
              />
              <button 
                onClick={handleSendMessage}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <ArrowRight className="w-6 h-6 text-brand-text" />
              </button>
            </div>
            <div className="flex flex-col items-center gap-1">
              <label className="w-12 h-12 rounded-full border-2 border-dashed border-brand-text/20 flex items-center justify-center cursor-pointer active:scale-90 transition-transform">
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                <Plus className="w-6 h-6 text-brand-text/40" />
              </label>
              <span className="text-[10px] font-bold text-brand-text-muted uppercase">Foto</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-brand-text">Checklist de Tareas</h3>
            <button 
              onClick={() => navigate('/progress/tasks')}
              className="w-8 h-8 bg-brand-text/10 rounded-full flex items-center justify-center"
            >
              <ArrowRight className="w-5 h-5 text-brand-text" />
            </button>
          </div>

          <div className="space-y-6">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={clsx(
                    "w-8 h-8 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-colors",
                    task.status === 'completed' 
                      ? "bg-blue-600 border-blue-600 text-white" 
                      : "bg-white border-brand-text/20"
                  )}
                >
                  {task.status === 'completed' && <Check className="w-5 h-5" />}
                </button>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-bold text-brand-text truncate">{task.name}</h4>
                  <div className="flex items-center gap-2 text-brand-text-muted">
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                      <line x1="4" y1="22" x2="4" y2="15" />
                    </svg>
                    <span className="text-sm whitespace-nowrap">{task.status === 'completed' ? 'Completado' : 'Estimado'}: {task.time}</span>
                  </div>
                </div>
                <div className="flex -space-x-3 flex-shrink-0">
                  {[...Array(task.images)].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                      <img 
                        src={`https://picsum.photos/seed/${task.id}-${i}/100/100`} 
                        alt="Task" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {task.images === 0 && (
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-brand-accent-red/10 shadow-sm" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const TaskDetails: React.FC = () => {
  const navigate = useNavigate();

  const tasks = [
    { id: '1', name: 'Corte y Armado', status: 'completed', time: '25 hr', images: 1 },
    { id: '2', name: 'Lijado', status: 'completed', time: '18 hr', images: 1 },
    { id: '3', name: 'Pintado', status: 'pending', time: '8 hr', images: 1 },
    { id: '4', name: 'Entrega', status: 'pending', time: '2 hr', images: 0 },
  ];

  return (
    <div className="min-h-screen bg-brand-bg max-w-md mx-auto relative flex flex-col">
      <header className="flex items-center justify-between px-6 py-6 relative">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card z-10"
        >
          <ChevronLeft className="w-6 h-6 text-brand-text" />
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold text-brand-text whitespace-nowrap pointer-events-none">
          Detalle de Tareas
        </h1>
        <div className="flex items-center gap-2 z-10">
          <button 
            onClick={() => navigate('/progress/tasks/edit')}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card text-brand-primary"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 flex items-center justify-center">
            <svg className="w-8 h-8 text-brand-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-white rounded-t-[48px] p-8 space-y-6 shadow-2xl mt-2">
        <div className="w-16 h-1 bg-brand-text/10 rounded-full mx-auto -mt-4 mb-6" />
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-brand-text">Aparador Mid-century</h2>
          <p className="text-base text-brand-text-muted leading-relaxed">
            Agregue notas importantes del detalle del proyecto o cambios a realizar.
          </p>
        </div>

        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <p className="text-xs font-black text-brand-text/40 uppercase tracking-widest"># Imágenes enviadas</p>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <img 
                    src={`https://picsum.photos/seed/detail-${i}/100/100`} 
                    alt="Detail" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-xs font-black text-brand-text/40 uppercase tracking-widest">Fecha de entrega</p>
            <p className="text-sm font-bold text-brand-text">Lunes, 23 Marzo 2026</p>
          </div>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white border border-brand-text/5 rounded-[24px] p-5 shadow-sm space-y-4 overflow-hidden">
              <div className="flex justify-between items-start gap-4">
                <h3 className="text-xl font-bold text-brand-text truncate flex-1">{task.name}</h3>
                <div className="flex items-center gap-1.5 text-brand-text/40 flex-shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" y1="22" x2="4" y2="15" />
                  </svg>
                  <span className="text-sm font-bold whitespace-nowrap">{task.time}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {task.images > 0 && (
                    <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                      <img 
                        src={`https://picsum.photos/seed/task-${task.id}/100/100`} 
                        alt="Evidence" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <label className="w-10 h-10 rounded-xl bg-brand-accent-red/10 flex items-center justify-center text-brand-text/40 active:scale-90 transition-transform flex-shrink-0 cursor-pointer">
                    <input type="file" className="hidden" accept="image/*" />
                    <Plus className="w-5 h-5" />
                  </label>
                  <span className="text-xs font-bold text-brand-text/40 truncate">Añadir evidencia</span>
                </div>
                <span className={clsx(
                  "text-xs font-black uppercase tracking-tighter flex-shrink-0 whitespace-nowrap",
                  task.status === 'completed' ? "text-brand-accent-green" : "text-brand-text/20"
                )}>
                  {task.status === 'completed' ? 'Completado' : 'Pendiente'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
