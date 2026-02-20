import React from 'react';
import { Layout } from '../components/Layout';
import { User, Mail, Phone, MapPin, Shield, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Account: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    { icon: User, label: 'Información Personal', path: '/account/edit' },
    { icon: Shield, label: 'Seguridad y Contraseña', path: '#' },
    { icon: Mail, label: 'Notificaciones', path: '#' },
    { icon: Phone, label: 'Soporte Técnico', path: '#' },
  ];

  return (
    <Layout title="Mi Cuenta">
      <div className="px-6 py-8 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-card">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Jorge"
              className="w-full h-full object-cover"
            />
          </div>
          <button 
            onClick={() => navigate('/account/edit')}
            className="absolute bottom-0 right-0 bg-brand-primary text-white p-2 rounded-full shadow-lg"
          >
            <User className="w-5 h-5" />
          </button>
        </div>

        <h2 className="text-3xl font-bold text-brand-text">Jorge Carpintero</h2>
        <p className="text-lg text-brand-text-muted mb-8">Maestro Artesano</p>

        <div className="w-full space-y-4">
          {sections.map((section, i) => (
            <button
              key={i}
              onClick={() => section.path !== '#' && navigate(section.path)}
              className="w-full bg-white rounded-2xl p-5 shadow-card flex items-center justify-between group active:scale-95 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-bg rounded-xl flex items-center justify-center text-brand-primary">
                  <section.icon className="w-6 h-6" />
                </div>
                <span className="text-xl font-semibold text-brand-text">{section.label}</span>
              </div>
              <ChevronRight className="w-6 h-6 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
            </button>
          ))}
        </div>

        <div className="w-full mt-12">
          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-brand-accent-red/10 text-brand-accent-red py-4 rounded-2xl text-xl font-bold shadow-sm hover:bg-brand-accent-red/20 transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </Layout>
  );
};

export const EditProfile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Editar Perfil">
      <div className="px-8 py-6 space-y-6 pb-12">
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-card mb-4">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Jorge"
              className="w-full h-full object-cover"
            />
          </div>
          <button className="text-brand-primary font-bold flex items-center gap-2">
            Cambiar foto <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Nombre completo</label>
          <input 
            type="text" 
            defaultValue="Jorge Carpintero"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Correo electrónico</label>
          <input 
            type="email" 
            defaultValue="jorge.carpintero@artesatrack.com"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Teléfono</label>
          <input 
            type="tel" 
            defaultValue="+51 987 654 321"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xl font-bold text-brand-text">Especialidad</label>
          <input 
            type="text" 
            defaultValue="Carpintería Fina y Ebanistería"
            className="w-full bg-white rounded-2xl py-4 px-6 text-lg shadow-card focus:outline-none"
          />
        </div>

        <div className="pt-8">
          <button 
            onClick={() => navigate('/account')}
            className="w-full bg-brand-primary text-white py-6 rounded-full text-2xl font-bold shadow-card active:scale-95 transition-transform"
          >
            Guardar Cambios
          </button>
        </div>
      </div>
    </Layout>
  );
};
