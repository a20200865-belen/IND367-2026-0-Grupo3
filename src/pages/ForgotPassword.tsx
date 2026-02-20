import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen w-full bg-brand-bg flex flex-col px-8 py-12 max-w-md mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card mb-8"
      >
        <ChevronLeft className="w-6 h-6 text-brand-text" />
      </button>

      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-primary tracking-tight">Recuperar contraseña</h1>
        <p className="text-brand-primary/60 font-medium mt-2">Te enviaremos un enlace para restablecerla</p>
      </div>

      {!submitted ? (
        <div className="w-full space-y-8">
          <div className="relative">
            <input 
              type="email" 
              placeholder="Ingresa tu correo"
              className="w-full bg-white rounded-full py-5 px-10 text-lg shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 placeholder:text-brand-text-muted transition-all"
            />
          </div>

          <button 
            onClick={() => setSubmitted(true)}
            className="w-full bg-brand-primary text-white text-2xl font-bold py-6 rounded-full shadow-card hover:bg-brand-primary/90 transition-all active:scale-95"
          >
            Enviar enlace
          </button>
        </div>
      ) : (
        <div className="w-full bg-white rounded-[40px] p-10 shadow-card text-center space-y-6">
          <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Mail className="w-10 h-10 text-brand-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-brand-text">¡Correo enviado!</h2>
            <p className="text-brand-text/60">Revisa tu bandeja de entrada para continuar.</p>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-brand-bg text-brand-primary font-bold py-4 rounded-full border-2 border-brand-primary/20 hover:bg-brand-primary/5 transition-all"
          >
            Volver al inicio
          </button>
        </div>
      )}
    </div>
  );
};
