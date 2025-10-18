import React, { useState } from 'react';
import { Search, Menu, X, RotateCw } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategorySelect: (category: string) => void;
  onLiveTvClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onCategorySelect, onLiveTvClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    'Quem Somos', 'Brasil', 'Fale Conosco', 'Notícias', 'Política', 'Esporte', 'Cidade', 'Vídeos', 'TV ao Vivo'
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-blue-900 border-b border-blue-800 sticky top-0 z-50">
      {/* Main Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <RotateCw className="text-white animate-spin" size={32} />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Chapadão 360 <span className="text-lg font-normal text-blue-200">notícias</span>
              </h1>
              <p className="text-sm text-blue-200 hidden md:block">Seu portal de notícias confiável</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-4">
            <form onSubmit={handleSearch} className="flex items-center">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar notícias..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-80 px-4 py-2 border border-blue-700 rounded-full focus:ring-2 focus:ring-blue-300 focus:border-transparent bg-white text-gray-900"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-700"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white hover:text-blue-200"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar notícias..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-blue-700 rounded-full focus:ring-2 focus:ring-blue-300 focus:border-transparent bg-white text-gray-900"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-700"
            >
              <Search size={20} />
            </button>
          </div>
        </form>
      </div>

      {/* Navigation */}
      <nav className={`bg-blue-800 ${isMobileMenuOpen ? 'block' : 'hidden'} md:block`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-center py-3">
            <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    if (category === 'TV ao Vivo') {
                      onLiveTvClick?.();
                    } else if (category === 'Quem Somos' || category === 'Fale Conosco') {
                      // Para páginas institucionais, não filtrar notícias
                      console.log(`Navegando para ${category}`);
                    } else {
                      onCategorySelect(category.toLowerCase());
                    }
                  }}
                  className="text-blue-100 hover:text-white px-3 py-2 text-sm font-medium transition-colors text-left md:text-center border-b border-blue-700 md:border-0 last:border-0"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Date Display */}
      <div className="bg-blue-800 border-b border-blue-700">
        <div className="container mx-auto px-4 py-2">
          <div className="text-center text-blue-100 text-sm">
            {new Date().toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </div>
    </header>
  );
};