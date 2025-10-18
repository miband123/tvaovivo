import React from 'react';
import { NewsArticle } from '../types/news';
import { X, Facebook, Twitter, MessageCircle, Link2, Mail } from 'lucide-react';

interface ShareModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  const shareUrl = `${window.location.origin}/noticia/${article.id}`;
  const shareText = `${article.title} - ${article.summary}`;

  const shareOptions = [
    {
      name: 'Facebook',
      icon: <Facebook size={20} />,
      color: 'bg-blue-600 hover:bg-blue-700',
      action: () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
      }
    },
    {
      name: 'Twitter',
      icon: <Twitter size={20} />,
      color: 'bg-sky-500 hover:bg-sky-600',
      action: () => {
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
      }
    },
    {
      name: 'WhatsApp',
      icon: <MessageCircle size={20} />,
      color: 'bg-green-500 hover:bg-green-600',
      action: () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
      }
    },
    {
      name: 'Email',
      icon: <Mail size={20} />,
      color: 'bg-gray-600 hover:bg-gray-700',
      action: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
      }
    },
    {
      name: 'Copiar Link',
      icon: <Link2 size={20} />,
      color: 'bg-purple-600 hover:bg-purple-700',
      action: () => {
        navigator.clipboard.writeText(shareUrl);
        alert('Link copiado para a área de transferência!');
        onClose();
      }
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Compartilhar Notícia</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-2">
            {article.title}
          </h4>
          <p className="text-xs text-gray-600 line-clamp-2">
            {article.summary}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {shareOptions.map((option) => (
            <button
              key={option.name}
              onClick={option.action}
              className={`${option.color} text-white p-3 rounded-lg flex items-center justify-center gap-2 transition-colors`}
            >
              {option.icon}
              <span className="text-sm font-medium">{option.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 mb-2">Link da notícia:</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 text-xs bg-white border border-gray-300 rounded px-2 py-1"
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(shareUrl);
                alert('Link copiado!');
              }}
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              <Link2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};