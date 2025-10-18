import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../types/news';
import { Share2, ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface MainNewsCarouselProps {
  articles: NewsArticle[];
  onShare: (article: NewsArticle) => void;
}

export const MainNewsCarousel: React.FC<MainNewsCarouselProps> = ({ articles, onShare }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const featuredArticles = articles.slice(0, 3);

  useEffect(() => {
    if (!isAutoPlaying || featuredArticles.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === featuredArticles.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredArticles.length]);

  const handleArticleClick = (article: NewsArticle) => {
    const articleUrl = `/artigo/${article.id}`;
    window.open(articleUrl, '_blank');
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? featuredArticles.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentIndex === featuredArticles.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  };

  if (featuredArticles.length === 0) return null;

  const currentArticle = featuredArticles[currentIndex];

  return (
    <div className="mb-8">
      <div className="relative group">
          <div className="relative overflow-hidden rounded-lg shadow-lg bg-white">
            {currentArticle.isBreaking && (
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold rounded-full animate-pulse">
                  🔴 URGENTE
                </span>
              </div>
            )}

            <div className="relative h-96 md:h-[450px] overflow-hidden">
              <img
                src={currentArticle.image}
                alt={currentArticle.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                onClick={() => handleArticleClick(currentArticle)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Navigation Arrows */}
              {featuredArticles.length > 1 && (
                <>
                  <button
                    onClick={goToPrevious}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-3">
                  {currentArticle.city ? (
                    <div className="flex items-center gap-2">
                      <span className="px-4 py-2 text-sm font-semibold rounded-full backdrop-blur-sm bg-gray-100 text-gray-800 border border-gray-300">
                        {currentArticle.city.toUpperCase()}
                      </span>
                      <span className="px-4 py-2 text-sm font-semibold rounded-full backdrop-blur-sm bg-white bg-opacity-20 text-white">
                        {currentArticle.category.toUpperCase()}
                      </span>
                    </div>
                  ) : (
                    <span className="px-4 py-2 text-sm font-semibold rounded-full backdrop-blur-sm bg-white bg-opacity-20 text-white">
                      {currentArticle.category.toUpperCase()}
                    </span>
                  )}
                </div>
                
                <h1 
                  className="text-3xl md:text-4xl font-bold mb-4 leading-tight cursor-pointer hover:text-gray-200 transition-colors"
                  style={{ fontFamily: 'Georgia, serif' }}
                  onClick={() => handleArticleClick(currentArticle)}
                >
                  {currentArticle.title}
                </h1>
                
                <p 
                  className="text-gray-200 text-lg mb-6 line-clamp-2 cursor-pointer hover:text-gray-100 transition-colors leading-relaxed max-w-4xl"
                  onClick={() => handleArticleClick(currentArticle)}
                >
                  {currentArticle.summary}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-300">
                    {currentArticle.publishedDate.toLocaleDateString('pt-BR')}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onShare(currentArticle);
                    }}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full transition-colors backdrop-blur-sm"
                  >
                    <Share2 size={16} />
                    <span>Compartilhar</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Slide Indicators */}
            {featuredArticles.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {featuredArticles.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-white w-6' 
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

      </div>
    </div>
  );
};