import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';

interface CotacaoData {
  produto: string;
  preco: number;
  variacao: number;
  unidade: string;
  data: string;
  local?: string;
}

interface ApiResponse {
  cotacoes?: CotacaoData[];
  produto?: string;
  preco?: number;
  variacao?: number;
  unidade?: string;
  data?: string;
  local?: string;
}

export const CepeaApiQuotes: React.FC = () => {
  const [cotacoes, setCotacoes] = useState<CotacaoData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // URLs dos endpoints da API
  const endpoints = [
    { name: 'Soja', url: '/cotacao/soja' },
    { name: 'Milho', url: '/cotacao/milho' },
    { name: 'Trigo', url: '/cotacao/trigo' }
  ];

  const fetchCotacoes = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Primeiro, tenta buscar todas as cotações do endpoint geral
      const response = await fetch('https://api.hawkmdz.com/cotacoes');
      
      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
      }
      
      const data: ApiResponse = await response.json();
      
      // Se o endpoint geral retornar um array de cotações
      if (data.cotacoes && Array.isArray(data.cotacoes)) {
        setCotacoes(data.cotacoes);
      } else {
        // Se não, busca individualmente cada produto
        const cotacoesIndividuais: CotacaoData[] = [];
        
        for (const endpoint of endpoints) {
          try {
            const produtoResponse = await fetch(`https://api.hawkmdz.com${endpoint.url}`);
            if (produtoResponse.ok) {
              const produtoData: ApiResponse = await produtoResponse.json();
              
              // Adapta a resposta para o formato esperado
              const cotacao: CotacaoData = {
                produto: produtoData.produto || endpoint.name,
                preco: produtoData.preco || 0,
                variacao: produtoData.variacao || 0,
                unidade: produtoData.unidade || 'R$/sc',
                data: produtoData.data || new Date().toISOString(),
                local: produtoData.local || 'Brasil'
              };
              
              cotacoesIndividuais.push(cotacao);
            }
          } catch (err) {
            console.warn(`Erro ao buscar ${endpoint.name}:`, err);
          }
        }
        
        setCotacoes(cotacoesIndividuais);
      }
      
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Erro ao buscar cotações:', err);
      setError('Não foi possível carregar as cotações. Tente novamente.');
      
      // Dados mock para demonstração em caso de erro
      const mockData: CotacaoData[] = [
        {
          produto: 'Soja',
          preco: 145.50,
          variacao: 2.3,
          unidade: 'R$/sc',
          data: new Date().toISOString(),
          local: 'Paraná'
        },
        {
          produto: 'Milho',
          preco: 68.75,
          variacao: -1.2,
          unidade: 'R$/sc',
          data: new Date().toISOString(),
          local: 'Mato Grosso'
        },
        {
          produto: 'Trigo',
          preco: 89.20,
          variacao: 0.8,
          unidade: 'R$/sc',
          data: new Date().toISOString(),
          local: 'Rio Grande do Sul'
        }
      ];
      
      setCotacoes(mockData);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCotacoes();
    
    // Atualiza a cada 5 minutos
    const interval = setInterval(fetchCotacoes, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const getVariacaoIcon = (variacao: number) => {
    if (variacao > 0) return <TrendingUp className="text-green-500" size={16} />;
    if (variacao < 0) return <TrendingDown className="text-red-500" size={16} />;
    return <Minus className="text-gray-500" size={16} />;
  };

  const getVariacaoColor = (variacao: number) => {
    if (variacao > 0) return 'text-green-600';
    if (variacao < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    }).format(price);
  };

  const formatVariacao = (variacao: number) => {
    const sign = variacao >= 0 ? '+' : '';
    return `${sign}${variacao.toFixed(2)}%`;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
          <TrendingUp className="text-green-600" size={18} />
          Cotações Agrícolas - Cepea
        </h3>
        
        <button
          onClick={fetchCotacoes}
          disabled={isLoading}
          className="text-gray-500 hover:text-green-600 transition-colors disabled:opacity-50"
          title="Atualizar cotações"
        >
          <RefreshCw className={`${isLoading ? 'animate-spin' : ''}`} size={16} />
        </button>
      </div>
      
      {error && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">{error}</p>
          <p className="text-yellow-600 text-xs mt-1">Exibindo dados de demonstração</p>
        </div>
      )}
      
      {isLoading ? (
        <div className="flex items-center justify-center h-32 text-gray-400">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
            <p className="text-sm">Carregando cotações...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {cotacoes.map((cotacao, index) => (
            <div key={index} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{cotacao.produto}</span>
                  {cotacao.local && (
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {cotacao.local}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {getVariacaoIcon(cotacao.variacao)}
                  <span className={`text-sm font-medium ${getVariacaoColor(cotacao.variacao)}`}>
                    {formatVariacao(cotacao.variacao)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(cotacao.preco)}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    /{cotacao.unidade}
                  </span>
                </div>
                
                <div className="text-xs text-gray-500">
                  {new Date(cotacao.data).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Fonte: Cepea/Esalq-USP</span>
          {lastUpdate && (
            <span>
              Atualizado: {lastUpdate.toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};