import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { articles } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { Category } from '../types';

export default function CategoryPage() {
  const { category: paramCategory } = useParams<{ category: string }>();
  const location = useLocation();
  
  // If we are on /blog, category should be treated as 'blog'
  const category = paramCategory || (location.pathname === '/blog' ? 'blog' : '');
  
  const filteredArticles = articles.filter((a) => {
    if (category === 'blog') return a.category !== 'guia';
    return a.category === category;
  });
  
  const categoryTitles: Record<string, string> = {
    hogar: 'Seguros de Hogar',
    coche: 'Seguros de Coche',
    vida: 'Seguros de Vida',
    salud: 'Seguros de Salud',
    blog: 'Nuestro Blog',
    guia: 'Guías y Comparativas'
  };

  const title = categoryTitles[category || 'blog'] || 'Artículos';

  return (
    <div className="py-12 md:py-20">
      <SEO 
        title={title} 
        description={`Explora todas nuestras guías y artículos sobre ${title}. Información experta y consejos prácticos.`} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{title}</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Todo lo que necesitas saber para proteger lo que más quieres con las mejores coberturas y al mejor precio.
          </p>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500">No se encontraron artículos en esta categoría.</p>
            <Link to="/" className="text-blue-600 font-bold mt-4 inline-block">Volver al inicio</Link>
          </div>
        )}
      </div>
    </div>
  );
}
