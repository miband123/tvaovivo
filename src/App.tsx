import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AdvertisementBanner } from './components/AdvertisementBanner';
import { MainNewsCarousel } from './components/MainNewsCarousel';
import { SmallNewsCard } from './components/SmallNewsCard';
import { NewsCard } from './components/NewsCard';
import { Sidebar } from './components/Sidebar';
import { ShareModal } from './components/ShareModal';
import { ArticlePage } from './components/ArticlePage';
import { Footer } from './components/Footer';
import { LiveTvPlayer } from './components/LiveTvPlayer';
import { CompactRadioPlayer } from './components/CompactRadioPlayer';
import { NewsArticle } from './types/news';
import { mockNews, categories, weatherData, horoscope, lotteryResults } from './data/mockData';

function App() {
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>(mockNews);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [shareArticle, setShareArticle] = useState<NewsArticle | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [showLiveTv, setShowLiveTv] = useState<boolean>(false);
  const [categorizedNews, setCategorizedNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    let filtered = mockNews;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(article => 
        article.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredNews(filtered);
  }, [selectedCategory, searchQuery]);

  // Filter news for categorized section
  useEffect(() => {
    const targetCategories = ['policial', 'esporte', 'agro negócio', 'chapadão do sul'];
    const filtered = mockNews.filter(article => 
      targetCategories.includes(article.category.toLowerCase())
    ).slice(0, 6);
    setCategorizedNews(filtered);
  }, []);

  // Listen for article page navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/artigo/')) {
        const articleId = path.split('/')[2];
        const article = mockNews.find(a => a.id === articleId);
        if (article) {
          setSelectedArticle(article);
        }
      } else {
        setSelectedArticle(null);
      }
    };

    // Handle initial load
    handlePopState();
    
    // Listen for browser navigation
    window.addEventListener('popstate', handlePopState);
    
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory(''); // Reset category filter when searching
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Reset search when selecting category
  };

  const handleShare = (article: NewsArticle) => {
    setShareArticle(article);
  };

  const handleBackToHome = () => {
    setSelectedArticle(null);
    setShowLiveTv(false);
    window.history.pushState({}, '', '/');
  };

  const handleShowLiveTv = () => {
    setShowLiveTv(true);
    setSelectedArticle(null);
    window.history.pushState({}, '', '/tv-ao-vivo');
  };

  const mainNews = filteredNews.slice(5, 11);

  // Show article page if an article is selected
  if (selectedArticle) {
    return (
      <ArticlePage
        article={selectedArticle}
        onBack={handleBackToHome}
        onShare={handleShare}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onSearch={handleSearch} 
        onCategorySelect={handleCategorySelect}
        onLiveTvClick={handleShowLiveTv}
      />
      <AdvertisementBanner />
      
      {/* Compact Radio Player */}
      <div className="container mx-auto px-4 py-4">
        <CompactRadioPlayer />
      </div>
      
      <main className="container mx-auto px-4 py-12">
        {/* Featured News Carousel - Always at top */}
        {!searchQuery && !selectedCategory && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>Destaques</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {}}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <span>Auto</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <MainNewsCarousel 
                  articles={filteredNews} 
                  onShare={handleShare}
                />
              </div>
              <div className="lg:col-span-1 space-y-6">
                <SmallNewsCard 
                  article={mockNews[3]} 
                  onShare={handleShare}
                />
                <SmallNewsCard 
                  article={mockNews[4]} 
                  onShare={handleShare}
                />
              </div>
            </div>
          </div>
        )}

        {/* TV ao Vivo - Full width section */}
        {!searchQuery && !selectedCategory && (
          <div className="mb-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                TV AO VIVO
              </h2>
              <div className="w-16 h-1 bg-red-600 mb-8"></div>
            </div>
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-red-600 text-white px-6 py-3">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                    Chapadão 360 TV - Ao Vivo
                  </h3>
                </div>
                <div className="aspect-video">
                  <LiveTvPlayer />
                </div>
              </div>
            </div>
            
            {/* Advertisement Section Below TV */}
            <div className="max-w-6xl mx-auto mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Advertisement 1 - Shopping/E-commerce */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden h-32 border border-gray-200">
                  <a href="#" target="_blank" rel="noopener noreferrer" className="block h-full">
                    <img 
                      src="https://fortgranmarmoraria.com.br/wp-content/uploads/2024/07/WhatsApp-CHame-agora.gif" 
                      alt="Publicidade - Ofertas Especiais" 
                      className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                    />
                  </a>
                </div>

                {/* Advertisement 2 - Technology/Business */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden h-32 border border-gray-200">
                  <a href="#" target="_blank" rel="noopener noreferrer" className="block h-full">
                    <img 
                      src="https://www.cipa.com.br/wp-content/uploads/2021/02/banner-anuncie-770x198-1.png" 
                      alt="Publicidade - Tecnologia e Negócios" 
                      className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Categorized News Section */}
        {!searchQuery && !selectedCategory && (
          <div className="mb-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Notícias por Categoria
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-8"></div>
            </div>
            
            {/* Seção Policial */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-red-600 mb-4 border-l-4 border-red-600 pl-4">
                POLICIAL
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockNews.filter(article => article.category.toLowerCase() === 'policial').slice(0, 4).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    size="medium"
                    onShare={handleShare}
                  />
                ))}
              </div>
            </div>

            {/* Seção Esporte */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-green-600 mb-4 border-l-4 border-green-600 pl-4">
                ESPORTE
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockNews.filter(article => article.category.toLowerCase() === 'esporte').slice(0, 4).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    size="medium"
                    onShare={handleShare}
                  />
                ))}
              </div>
            </div>

            {/* Seção Agro Negócio */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-yellow-600 mb-4 border-l-4 border-yellow-600 pl-4">
                AGRONEGÓCIO
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockNews.filter(article => article.category.toLowerCase() === 'agro negócio').slice(0, 4).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    size="medium"
                    onShare={handleShare}
                  />
                ))}
              </div>
            </div>

            {/* Seção Chapadão do Sul */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-blue-600 mb-4 border-l-4 border-blue-600 pl-4">
                CHAPADÃO DO SUL
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockNews.filter(article => article.category.toLowerCase() === 'chapadão do sul').slice(0, 4).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    size="medium"
                    onShare={handleShare}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Advertisement Section After Category News */}
        {!searchQuery && !selectedCategory && (
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Advertisement 1 - Services/Local Business */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden h-32 border border-gray-200">
                <a href="#" target="_blank" rel="noopener noreferrer" className="block h-full">
                  <img 
                    src="https://www.cipa.com.br/wp-content/uploads/2021/02/banner-anuncie-770x198-1.png" 
                    alt="Publicidade - Serviços Locais" 
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </a>
              </div>

              {/* Advertisement 2 - Health/Education */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden h-32 border border-gray-200">
                <a href="#" target="_blank" rel="noopener noreferrer" className="block h-full">
                  <img 
                    src="https://fortgranmarmoraria.com.br/wp-content/uploads/2024/07/WhatsApp-CHame-agora.gif" 
                    alt="Publicidade - Saúde e Educação" 
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Search Results Header */}
            {(searchQuery || selectedCategory) && (
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {searchQuery ? `Resultados para "${searchQuery}"` : 
                   `Notícias - ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
                </h2>
                <p className="text-gray-600 text-lg">
                  {filteredNews.length} notícia{filteredNews.length !== 1 ? 's' : ''} encontrada{filteredNews.length !== 1 ? 's' : ''}
                </p>
                <div className="w-16 h-1 bg-blue-600 mt-3"></div>
              </div>
            )}

            {/* News Grid */}
            {filteredNews.length > 0 ? (
              <div className="space-y-8">
                {(searchQuery || selectedCategory ? filteredNews : mainNews).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    size="large"
                    onShare={handleShare}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-600 text-xl mb-4">Nenhuma notícia encontrada.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('');
                  }}
                  className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors font-medium"
                >
                  Ver todas as notícias
                </button>
              </div>
            )}

            {/* Load More Button */}
            {filteredNews.length > 6 && !searchQuery && !selectedCategory && (
              <div className="text-center mt-12">
                <button className="bg-gray-900 text-white px-12 py-4 rounded-full hover:bg-gray-800 transition-colors font-medium text-lg">
                  Carregar mais notícias
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar
              weather={weatherData}
              horoscope={horoscope}
              lottery={lotteryResults}
            />
          </div>
        </div>
      </main>

      <Footer onLiveTvClick={handleShowLiveTv} />

      {/* Share Modal */}
      <ShareModal
        article={shareArticle}
        onClose={() => setShareArticle(null)}
      />
    </div>
  );
}

export default App;