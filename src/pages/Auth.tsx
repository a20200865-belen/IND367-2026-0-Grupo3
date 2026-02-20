import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full bg-brand-bg flex items-center justify-center max-w-md mx-auto">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-48 h-48 relative flex items-center justify-center">
          {/* Refined Logo: Stylized Hammer and Wood Grain */}
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 100 100" className="w-32 h-32 text-brand-primary fill-current">
              <path d="M20 30 L80 30 L80 40 L20 40 Z" /> {/* Hammer Head */}
              <path d="M45 40 L55 40 L55 85 L45 85 Z" /> {/* Hammer Handle */}
              <path d="M15 80 Q50 95 85 80" fill="none" stroke="currentColor" strokeWidth="3" /> {/* Wood Curve */}
            </svg>
            <div className="mt-2 whitespace-nowrap">
              <span className="text-3xl font-serif font-bold text-brand-primary tracking-tight">ArtesaTrack</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-brand-bg flex flex-col items-center px-8 py-12 max-w-md mx-auto">
      <div className="mt-16 mb-12 flex flex-col items-center">
        <div className="w-24 h-24 text-brand-primary mb-4">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <path d="M20 30 L80 30 L80 40 L20 40 Z" />
            <path d="M45 40 L55 40 L55 85 L45 85 Z" />
            <path d="M15 80 Q50 95 85 80" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>
        <h1 className="text-5xl font-serif font-bold text-brand-primary tracking-tight">ArtesaTrack</h1>
        <p className="text-brand-primary/60 font-medium mt-2">Gestión Maestra</p>
      </div>

      <div className="w-full space-y-5 mt-4">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Ingresa tu usuario"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>
        <div className="relative">
          <input 
            type="password" 
            placeholder="Ingresa tu contraseña"
            className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
          />
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => navigate('/forgot-password')}
            className="text-brand-primary/70 italic text-sm hover:text-brand-primary transition-colors font-medium"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <div className="pt-6">
          <button 
            onClick={() => navigate('/home')}
            className="w-full bg-brand-primary text-white text-2xl font-bold py-6 rounded-full shadow-card hover:bg-brand-primary/90 transition-all active:scale-95"
          >
            Iniciar Sesión
          </button>
        </div>

        <div className="text-center pt-6">
          <p className="text-brand-primary/80 text-lg">
            ¿No tienes una cuenta? <button onClick={() => navigate('/register')} className="font-bold text-brand-primary hover:underline">Regístrate</button>
          </p>
        </div>
      </div>
    </div>
  );
};
