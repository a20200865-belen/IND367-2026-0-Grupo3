import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, Image as ImageIcon, HardDrive, Cloud, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const UploadImage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...filesArray]);
      
      const newPreviews = filesArray.map((file: File) => URL.createObjectURL(file));
      setPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <Layout title="Subir Imágenes">
      <div className="px-6 py-6 space-y-8 pb-24">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
          <h2 className="text-xl font-bold text-brand-text">Añadir Evidencia</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="bg-white rounded-3xl p-6 shadow-card flex flex-col items-center justify-center gap-3 cursor-pointer active:scale-95 transition-all border-2 border-transparent hover:border-brand-primary/20">
            <input type="file" multiple className="hidden" onChange={handleFileChange} accept="image/*" />
            <div className="w-12 h-12 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
              <ImageIcon className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-brand-text">Galería</span>
          </label>

          <button className="bg-white rounded-3xl p-6 shadow-card flex flex-col items-center justify-center gap-3 active:scale-95 transition-all border-2 border-transparent hover:border-brand-primary/20">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
              <HardDrive className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-brand-text">Google Drive</span>
          </button>

          <button className="bg-white rounded-3xl p-6 shadow-card flex flex-col items-center justify-center gap-3 active:scale-95 transition-all border-2 border-transparent hover:border-brand-primary/20">
            <div className="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center text-sky-500">
              <Cloud className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-brand-text">OneDrive</span>
          </button>

          <button className="bg-white rounded-3xl p-6 shadow-card flex flex-col items-center justify-center gap-3 active:scale-95 transition-all border-2 border-transparent hover:border-brand-primary/20">
            <div className="w-12 h-12 bg-brand-text/5 rounded-2xl flex items-center justify-center text-brand-text/40">
              <PlusIcon className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-brand-text">Otros</span>
          </button>
        </div>

        {previews.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-brand-text">Vista previa ({previews.length})</h3>
            <div className="grid grid-cols-3 gap-3">
              {previews.map((src, i) => (
                <div key={i} className="relative aspect-square rounded-2xl overflow-hidden shadow-sm group">
                  <img src={src} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 w-6 h-6 bg-brand-accent-red text-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4">
          <button 
            disabled={previews.length === 0}
            onClick={() => navigate(-1)}
            className="w-full bg-brand-primary text-white py-5 rounded-full text-xl font-bold shadow-card flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <Upload className="w-6 h-6" />
            Subir Imágenes
          </button>
        </div>
      </div>
    </Layout>
  );
};

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
