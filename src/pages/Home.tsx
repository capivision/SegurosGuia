import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { Shield, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  const latestArticles = [...articles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 6);

  return (
    <div>
      <SEO 
        title="Inicio" 
        description="SeguroGuía es tu portal informativo sobre seguros de hogar, coche, vida y salud en España. Guías reales y consejos para ahorrar." 
      />

      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Información 100% Real y Útil</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Entiende tus seguros de una vez por todas
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              No dejes que la letra pequeña te confunda. En SeguroGuía te explicamos todo sobre seguros de hogar, coche, vida y salud con un lenguaje claro y directo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/blog" 
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                Explorar Guías
              </Link>
              <Link 
                to="/sobre-mi" 
                className="px-8 py-4 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Saber más
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Contenido Original', desc: 'Artículos escritos por expertos para ayudarte a decidir mejor.' },
              { title: 'Sin Publicidad Engañosa', desc: 'No vendemos seguros, solo te damos la información que necesitas.' },
              { title: 'Actualizado a 2026', desc: 'Toda la normativa y precios revisados para el mercado actual.' }
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Últimos Artículos</h2>
              <p className="text-gray-500">Nuestras guías más recientes para proteger tu patrimonio.</p>
            </div>
            <Link to="/blog" className="hidden sm:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              Ver todo el blog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          <div className="mt-12 text-center sm:hidden">
            <Link to="/blog" className="inline-flex items-center gap-2 text-blue-600 font-bold">
              Ver todo el blog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-16 text-center border border-white/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Tienes dudas sobre algún seguro?</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              Estamos aquí para ayudarte. Revisa nuestras guías completas o contáctanos si necesitas información específica.
            </p>
            <Link 
              to="/contacto" 
              className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors inline-block"
            >
              Contactar ahora
            </Link>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-700 rounded-full blur-3xl opacity-50"></div>
      </section>
    </div>
  );
}
