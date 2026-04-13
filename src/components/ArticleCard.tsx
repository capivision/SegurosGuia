import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider rounded">
            {article.category}
          </span>
          <span className="text-gray-400 text-xs flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(article.date).toLocaleDateString('es-ES')}
          </span>
        </div>
        <Link to={`/articulo/${article.slug}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-6 line-clamp-3">
          {article.excerpt}
        </p>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-3 h-3 text-blue-600" />
          </div>
          <span className="text-xs font-medium text-gray-600">{article.author}</span>
        </div>
        <Link 
          to={`/articulo/${article.slug}`}
          className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all"
        >
          Leer más <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
