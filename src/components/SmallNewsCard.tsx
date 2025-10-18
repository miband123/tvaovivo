import React from 'react';
import { NewsArticle } from '../types/news';
import { Share2 } from 'lucide-react';

interface SmallNewsCardProps {
  article: NewsArticle;
  onShare: (article: NewsArticle) => void;
}

export const SmallNewsCard: React.FC<SmallNewsCardProps> = ({ article, onShare }) => {
  const handleArticleClick = () => {
    const articleUrl = `/artigo/${article.id}`;
    window.open(articleUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow" onClick={handleArticleClick}>
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-32 object-cover group-hover:opacity-90 transition-opacity"
      />
      <div className="p-4">
        <div className="mb-2">
          {article.city ? (
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-1 text-xs font-semibold rounded text-gray-700 bg-gray-50 border border-gray-300">
                {article.city.toUpperCase()}
              </span>
              <span className="inline-block px-2 py-1 text-xs font-semibold rounded bg-blue-600 text-white">
                {article.category.toUpperCase()}
              </span>
            </div>
          ) : (
            <span className="inline-block px-2 py-1 text-xs font-semibold rounded bg-blue-600 text-white">
              {article.category.toUpperCase()}
            </span>
          )}
        </div>
        <h4 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors mb-2 leading-tight">
          {article.title}
        </h4>
        <div className="flex items-center justify-between">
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
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};