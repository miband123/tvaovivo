import React from 'react';

export const AdvertisementBanner: React.FC = () => {
  return (
    <div className="bg-gray-100 border-b border-gray-200">
      <div className="container mx-auto px-4 py-3">
        {/* Espaço para Banner Publicitário */}
        <div className="bg-white rounded border border-gray-300 overflow-hidden">
          <a 
            href="https://example.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block hover:opacity-90 transition-opacity"
          >
            {/* Substitua a URL abaixo pela URL do seu banner */}
            <img 
              src="https://mundonegro.inf.br/wp-content/uploads/2011/10/BANER-1400.jpg" 
              alt="Publicidade" 
              className="w-full h-24 md:h-32 object-cover"
            />
          </a>
          
          {/* Indicador de publicidade */}
          <div className="absolute top-2 left-2">
            <span className="bg-black bg-opacity-50 text-white px-2 py-1 text-xs rounded">
              PUBLICIDADE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};