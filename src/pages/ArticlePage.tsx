import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { articles } from '../data/articles';
import { SEO } from '../components/SEO';
import { Calendar, User, Clock, ChevronRight, ArrowLeft, AlertCircle } from 'lucide-react';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Artículo no encontrado</h1>
        <p className="text-slate-600 mb-8 text-center">Lo sentimos, el artículo que buscas no existe o ha sido movido.</p>
        <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="bg-white">
      <SEO title={article.title} description={article.metaDescription} />

      {/* Hero Section */}
      <div className="bg-slate-50 border-b border-slate-200 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 overflow-x-auto whitespace-nowrap pb-2 md:pb-0">
            <Link to="/" className="hover:text-blue-600 transition-colors">Inicio</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to={`/categoria/${article.category}`} className="hover:text-blue-600 transition-colors capitalize">
              {article.category}
            </Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span className="text-slate-900 font-medium truncate">{article.title}</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                {article.author.charAt(0)}
              </div>
              <span className="font-medium text-slate-900">{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>10 min de lectura</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <article className="lg:col-span-8">
            <div className="markdown-body">
              <ReactMarkdown>{article.content}</ReactMarkdown>
            </div>

            {/* Article Footer CTA */}
            <div className="mt-16 p-8 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">¿Te ha sido útil esta guía?</h3>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  En SeguroGuía trabajamos para que entiendas tus pólizas sin complicaciones. Si tienes dudas sobre qué seguro elegir, consulta nuestras otras guías especializadas.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    to={`/categoria/${article.category}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
                  >
                    Ver más sobre {article.category} <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link 
                    to="/contacto"
                    className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition-all"
                  >
                    Contactar con nosotros
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            {/* Trust Box */}
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
              <div className="flex items-center gap-3 text-blue-600 mb-4">
                <AlertCircle className="w-6 h-6" />
                <h3 className="font-bold text-lg">Información Verificada</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Este contenido ha sido revisado por nuestro equipo de expertos para asegurar que cumple con la normativa vigente en España (2026).
              </p>
              <Link to="/sobre-mi" className="text-blue-600 font-bold text-sm hover:underline">
                Saber más sobre nuestra metodología
              </Link>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  Artículos Relacionados
                </h3>
                <div className="space-y-6">
                  {relatedArticles.map((rel) => (
                    <Link 
                      key={rel.id} 
                      to={`/articulo/${rel.slug}`}
                      className="group block"
                    >
                      <div className="bg-slate-50 p-4 rounded-2xl border border-transparent group-hover:border-blue-200 group-hover:bg-white transition-all">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block mb-2">
                          {rel.category}
                        </span>
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                          {rel.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Newsletter/CTA */}
            <div className="bg-slate-900 p-8 rounded-3xl text-white">
              <h3 className="font-bold text-xl mb-4">Evita errores comunes</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Suscríbete a nuestras alertas informativas y recibe consejos prácticos para ahorrar en tus seguros cada mes.
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Tu email" 
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="w-full bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
                  Quiero aprender a elegir
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-slate-100 py-12">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-slate-500 hover:text-blue-600 font-medium transition-colors"
          >
            Subir arriba
          </button>
        </div>
      </div>
    </div>
  );
}
