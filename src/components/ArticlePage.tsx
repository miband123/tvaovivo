import React from 'react';
import { NewsArticle } from '../types/news';
import { ArrowLeft, Share2, Clock, User, Calendar, Tag } from 'lucide-react';

interface ArticlePageProps {
  article: NewsArticle;
  onBack: () => void;
  onShare: (article: NewsArticle) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ article, onBack, onShare }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Voltar</span>
            </button>
            
            <h1 className="text-2xl font-bold text-blue-600">
              Chapadão 360 <span className="text-lg font-normal">notícias</span>
            </h1>
            
            <button
              onClick={() => onShare(article)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Share2 size={16} />
              <span>Compartilhar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Breaking News Badge */}
            {article.isBreaking && (
              <div className="bg-red-600 text-white px-6 py-2">
                <span className="font-bold text-sm">🔴 NOTÍCIA URGENTE</span>
              </div>
            )}

            {/* Category Badge */}
            <div className="px-6 pt-6">
              <span className="inline-block bg-blue-600 text-white px-4 py-2 text-sm font-semibold rounded-full">
                {article.category.toUpperCase()}
              </span>
            </div>

            {/* Article Header */}
            <div className="px-6 py-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                {article.title}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                {article.summary}
              </p>

              {/* Article Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 border-b border-gray-200 pb-4">
                <div className="flex items-center gap-1">
                  <User size={16} />
                  <span>Por {article.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>{formatDate(article.publishedDate)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{article.readTime} de leitura</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="px-6">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>

            {/* Article Body */}
            <div className="px-6 py-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-800 leading-relaxed mb-6 text-lg">
                  {article.content}
                </p>
                
                {/* Expanded content for demonstration */}
                <p className="text-gray-800 leading-relaxed mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                
                <p className="text-gray-800 leading-relaxed mb-6">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                
                <p className="text-gray-800 leading-relaxed mb-6">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
                
                <p className="text-gray-800 leading-relaxed mb-6">
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                </p>
              </div>

              {/* Tags */}
              {article.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag size={16} className="text-gray-500" />
                    <span className="text-sm font-semibold text-gray-700">Tags:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Article Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Publicado em {formatDate(article.publishedDate)}
                </div>
                <button
                  onClick={() => onShare(article)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Share2 size={16} />
                  <span>Compartilhar</span>
                </button>
              </div>
            </div>
          </article>

          {/* Related Articles Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Notícias Relacionadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Placeholder for related articles */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-32 bg-gray-200"></div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Notícia relacionada {i}</h3>
                    <p className="text-sm text-gray-600">Resumo da notícia relacionada...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};