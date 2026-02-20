import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Download, Plus, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';
import { useNavigate } from 'react-router-dom';

export const Report: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Resumen' | 'Imagenes' | 'PDF'>('Resumen');

  return (
    <Layout title="Reporte">
      <div className="px-6 py-6 space-y-8 pb-12">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-6 h-6 text-brand-text" />
          </button>
        </div>

        <div className="flex gap-3">
          {(['Resumen', 'Imagenes', 'PDF'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={clsx(
                "flex-1 py-3 px-4 rounded-full text-base font-bold transition-all shadow-card",
                activeTab === tab 
                  ? "bg-brand-text text-white" 
                  : "bg-white text-brand-text/60"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Resumen' && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1 bg-white rounded-2xl p-5 shadow-card space-y-1">
                <p className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Presupuesto</p>
                <p className="text-2xl font-black text-brand-text">S/ 100.00</p>
                <p className="text-[10px] text-brand-text/40 italic">*Precio variable</p>
              </div>
              <div className="flex-1 bg-white rounded-2xl p-5 shadow-card space-y-1">
                <p className="text-sm font-black text-brand-text/40 uppercase tracking-widest">Fecha de entrega</p>
                <p className="text-2xl font-black text-brand-text">23/03</p>
                <p className="text-[10px] text-brand-text/40 italic">*Fecha variable</p>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-6 shadow-card space-y-6">
              <h3 className="text-xl font-bold text-brand-text">Detalles</h3>
              <div className="overflow-hidden rounded-2xl border border-brand-text/5">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-text/5 text-brand-text text-[10px] uppercase font-black tracking-widest">
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Nombre</th>
                      <th className="py-3 px-4">Cant.</th>
                      <th className="py-3 px-4">Precio</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-brand-text font-medium">
                    <tr className="border-b border-brand-text/5">
                      <td className="py-4 px-4 opacity-40">1</td>
                      <td className="py-4 px-4">Madera de ebano</td>
                      <td className="py-4 px-4">1 p.</td>
                      <td className="py-4 px-4 font-bold">S/ 10.00</td>
                    </tr>
                    <tr className="border-b border-brand-text/5">
                      <td className="py-4 px-4 opacity-40">2</td>
                      <td className="py-4 px-4">..</td>
                      <td className="py-4 px-4">..</td>
                      <td className="py-4 px-4 font-bold">S/ 10.00</td>
                    </tr>
                    <tr className="border-b border-brand-text/5">
                      <td className="py-4 px-4 opacity-40">3</td>
                      <td className="py-4 px-4"></td>
                      <td className="py-4 px-4">...</td>
                      <td className="py-4 px-4 font-bold">S/ 10.00</td>
                    </tr>
                    <tr className="border-b border-brand-text/5">
                      <td className="py-4 px-4 opacity-40">4</td>
                      <td className="py-4 px-4">Tiempo de trabajo</td>
                      <td className="py-4 px-4">16 h.</td>
                      <td className="py-4 px-4 font-bold">S/ 10.00</td>
                    </tr>
                    <tr className="bg-brand-text/5">
                      <td className="py-5 px-4 text-lg font-black" colSpan={2}>Total</td>
                      <td className="py-5 px-4 text-lg font-black text-right" colSpan={2}>S/ 40.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card space-y-3">
              <h3 className="text-lg font-bold text-brand-text">Descripción</h3>
              <p className="text-sm text-brand-text/60 leading-relaxed">
                Mueble de mesa de centro minimalista de madera de ebano. <br />
                Se acordo adicional bla bla bla...
              </p>
            </div>
          </div>
        )}

        {activeTab === 'Imagenes' && (
          <div className="space-y-6">
            {[
              { id: '1', title: 'Corte y Armado', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400' },
              { id: '2', title: 'Lijado', img: 'https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=400' },
              { id: '3', title: 'Pintura', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
              { id: '4', title: 'Entrega', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400' },
            ].map((section) => (
              <div key={section.id} className="bg-white rounded-2xl p-5 shadow-card space-y-4">
                <h3 className="text-lg font-bold text-brand-text">{section.title}</h3>
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden shadow-sm">
                    <img src={section.img} alt={section.title} className="w-full h-full object-cover" />
                  </div>
                  <button 
                    onClick={() => navigate('/report/upload')}
                    className="w-24 h-24 rounded-xl border-2 border-brand-text/10 flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Plus className="w-8 h-8 text-brand-text/20" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'PDF' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-card space-y-3">
              <h3 className="text-lg font-bold text-brand-text">Descarga Maestro</h3>
              <p className="text-sm text-brand-text/60">Reporte_mueble_de_sobremesa.pdf</p>
              <button className="flex items-center justify-center w-10 h-10 bg-white rounded-lg shadow-card hover:bg-black/5 active:scale-95 transition-all">
                <Download className="w-6 h-6 text-brand-text" />
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card space-y-3">
              <h3 className="text-lg font-bold text-brand-text">Descarga Cliente</h3>
              <p className="text-sm text-brand-text/60">Reporte_cliente_mueble_de_sobremesa.pdf</p>
              <button className="flex items-center justify-center w-10 h-10 bg-white rounded-lg shadow-card hover:bg-black/5 active:scale-95 transition-all">
                <Download className="w-6 h-6 text-brand-text" />
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
