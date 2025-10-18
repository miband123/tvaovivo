import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onLiveTvClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onLiveTvClick }) => {
  return (
    <footer className="bg-blue-900 text-white mt-16">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>
              Chapadão 360 <span className="text-lg font-normal">notícias</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Seu portal de notícias confiável e atualizado. Informações precisas, 
              análises profundas e cobertura completa dos acontecimentos que importam.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Categorias</h4>
            <ul className="space-y-3">
              {[
                'Brasil', 'Cidades', 'Economia', 'Esportes', 
                'Cultura', 'Internacional', 'Tecnologia', 'Educação'
              ].map((category) => (
                <li key={category}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Serviços</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Newsletter</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">RSS Feed</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">App Mobile</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Alertas por Email</a></li>
              <li>
                <button 
                  onClick={onLiveTvClick}
                  className="text-gray-300 hover:text-white transition-colors text-left"
                >
                  TV ao Vivo
                </button>
              </li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Podcast</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <MapPin size={18} className="text-gray-400" />
                <span className="text-gray-300">São Paulo, SP - Brasil</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-gray-400" />
                <span className="text-gray-300">(11) 1234-5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-gray-400" />
                <span className="text-gray-300">contato@newsportal.com</span>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="font-semibold mb-3">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  className="flex-1 px-4 py-3 bg-blue-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-blue-200"
                />
                <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg font-medium transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex flex-wrap gap-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Sobre Nós
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Anuncie Conosco
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Fale Conosco
              </a>
            </div>
            <p className="text-gray-400">
              © 2025 NewsPortal. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};