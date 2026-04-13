import React from 'react';
import { SEO } from '../components/SEO';
import { Shield, Target, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="py-12 md:py-24">
      <SEO 
        title="Sobre Nosotros - Nuestra Misión de Transparencia" 
        description="Conoce SeguroGuía: un portal independiente dedicado a explicar el mundo de los seguros en España con claridad, datos reales y total transparencia." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Nuestra Misión: <span className="text-blue-600">Transparencia</span> en Seguros
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Ayudamos a los ciudadanos en España a navegar el complejo mercado asegurador con información honesta, técnica y fácil de entender.
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed mb-16">
          <h2 className="text-slate-900">¿Quiénes somos y por qué existimos?</h2>
          <p>
            SeguroGuía no es una compañía de seguros, ni una correduría, ni un comparador que prioriza comisiones. Somos un <strong>portal informativo independiente</strong> nacido de una necesidad real: la falta de claridad en las pólizas que afectan al día a día de las familias españolas.
          </p>
          <p>
            En un mercado saturado de tecnicismos y "letra pequeña", nuestro objetivo es actuar como un traductor. Queremos que cuando contrates un seguro de hogar, coche, vida o salud, sepas exactamente qué estás pagando, qué está excluido y cómo actuar en caso de siniestro.
          </p>

          <div className="info-block">
            <strong>Nota de Transparencia:</strong> Este sitio web es puramente informativo. No vendemos pólizas directamente ni gestionamos siniestros. Nuestra labor es la divulgación y la educación financiera en el ámbito asegurador.
          </div>

          <h2 className="text-slate-900">Nuestro Compromiso Editorial</h2>
          <p>
            Para garantizar la máxima utilidad de nuestro contenido, seguimos tres pilares fundamentales:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 mb-3 text-xl">Datos Reales</h3>
            <p className="text-slate-500 leading-relaxed">
              No hablamos en abstracto. Incluimos rangos de precios actuales en España y ejemplos de siniestros reales.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 mb-3 text-xl">Independencia</h3>
            <p className="text-slate-500 leading-relaxed">
              Analizamos pros y contras de cada producto. Si algo no merece la pena, te lo diremos claramente.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 mb-3 text-xl">Enfoque Humano</h3>
            <p className="text-slate-500 leading-relaxed">
              Escribimos para personas, no para algoritmos. Nuestra prioridad es que resuelvas tus dudas en 5 minutos.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">¿Cómo nos financiamos?</h2>
            <p className="text-slate-300 mb-8 text-lg leading-relaxed">
              Para mantener este portal gratuito y libre de muros de pago, utilizamos publicidad relevante y enlaces de afiliación. Sin embargo, esto <strong>nunca</strong> influye en nuestra opinión editorial. Si una póliza es deficiente, lo señalaremos independientemente de nuestra relación comercial.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Creemos que la confianza es nuestro activo más valioso. Si tienes dudas, sugerencias o has tenido una mala experiencia con un seguro que quieras compartir, estamos a tu disposición en nuestra sección de contacto.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
