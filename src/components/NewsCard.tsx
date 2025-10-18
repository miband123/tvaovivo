import React from 'react';
import { NewsArticle } from '../types/news';
import { Share2 } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  size?: 'small' | 'medium' | 'large';
  onShare: (article: NewsArticle) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, size = 'medium', onShare }) => {
  const handleArticleClick = () => {
    const articleUrl = `/artigo/${article.id}`;
    window.open(articleUrl, '_blank');
  };

  const cardClasses = {
    small: 'group cursor-pointer hover:opacity-80 transition-opacity',
    medium: 'bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow duration-300 cursor-pointer',
    large: 'bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow duration-300 cursor-pointer'
  };

  const imageClasses = {
    small: 'w-full h-24 object-cover',
    medium: 'w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300',
    large: 'w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300'
  };

  if (size === 'small') {
    return (
      <div className={cardClasses[size]} onClick={handleArticleClick}>
        <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
          {/* City and Category */}
          <div className="px-4 pt-4 pb-2">
            <span className="text-sm font-medium text-blue-600">
              {article.city ? `${article.city} - ${article.category.toUpperCase()}` : article.category.toUpperCase()}
            </span>
          </div>
          
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-48 object-cover"
          />
          
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors mb-3 leading-tight">
              {article.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-3">
              {article.summary}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <span className="text-xs text-gray-500">
                {article.publishedDate.toLocaleDateString('pt-BR')}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onShare(article);
                }}
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className={cardClasses[size]} style={{ fontFamily: 'Georgia, serif' }}>
      {article.isBreaking && (
        <div className="bg-red-600 text-white px-4 py-2">
          <span className="text-xs font-bold tracking-wide">🔴 URGENTE</span>
        </div>
      )}
      
      <div className="relative overflow-hidden" onClick={handleArticleClick}>
        <img
          src={article.image}
          alt={article.title}
          className={imageClasses[size]}
        />
      </div>

      <div className="p-6">
        {/* City and Category */}
        <div className="mb-3">
          {article.city ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-300 px-2 py-1 rounded">
                {article.city.toUpperCase()}
              </span>
              <span className="text-sm font-medium text-blue-600">
                {article.category.toUpperCase()}
              </span>
            </div>
          ) : (
            <span className="text-sm font-medium text-blue-600">
              {article.category.toUpperCase()}
            </span>
          )}
        </div>
        
        <div onClick={handleArticleClick}>
          <h2 className={`font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 leading-tight ${
            size === 'large' ? 'text-2xl' : 'text-xl'
          }`} style={{ fontFamily: 'Georgia, serif' }}>
            {article.title}
          </h2>
          
          <p className="text-gray-700 text-base mb-4 line-clamp-3 leading-relaxed">
            {article.summary}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500">
              {article.publishedDate.toLocaleDateString('pt-BR')}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(article);
              }}
              className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors text-sm"
            >
              <Share2 size={16} />
              <span>Compartilhar</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};