import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export const Register: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-brand-bg flex flex-col px-8 py-12 max-w-md mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card mb-8"
      >
        <ChevronLeft className="w-6 h-6 text-brand-text" />
      </button>

      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-primary tracking-tight">Crea tu cuenta</h1>
        <p className="text-brand-primary/60 font-medium mt-2">Únete a la maestría artesanal</p>
      </div>

      <div className="w-full space-y-5">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Nombre completo"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>
        <div className="relative">
          <input 
            type="email" 
            placeholder="Correo electrónico"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>
        <div className="relative">
          <input 
            type="password" 
            placeholder="Contraseña"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>
        <div className="relative">
          <input 
            type="password" 
            placeholder="Confirmar contraseña"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>

        <div className="pt-6">
          <button 
            onClick={() => navigate('/home')}
            className="w-full bg-brand-primary text-white text-2xl font-bold py-6 rounded-full shadow-card hover:bg-brand-primary/90 transition-all active:scale-95"
          >
            Registrarse
          </button>
        </div>

        <div className="text-center pt-6">
          <p className="text-brand-primary/80 text-lg">
            ¿Ya tienes una cuenta? <button onClick={() => navigate('/login')} className="font-bold text-brand-primary hover:underline">Inicia Sesión</button>
          </p>
        </div>
      </div>
    </div>
  );
};
