import React, { useState, useEffect } from 'react';
import { Trophy, TrendingUp, RefreshCw } from 'lucide-react';

// Nova interface para os dados da ESPN
interface EspnTeamStanding {
  team: {
    id: string;
    displayName: string;
    logos: Array<{ href: string }>;
  };
  stats: Array<{ name: string; shortDisplayName: string; value: number }>;
}

// Interface para os dados já processados (para manter o resto do componente igual)
interface ProcessedStanding {
  rank: number;
  team: {
    id: string;
    name: string;
    logo: string;
  };
  points: number;
  all: {
    played: number;
    win: number;
    draw: number;
    lose: number;
  };
  goalsDiff: number;
}

export const BrasileiroWidget: React.FC = () => {
  const [standings, setStandings] = useState<ProcessedStanding[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [leagueName, setLeagueName] = useState("Brasileirão Série A");
  const [season, setSeason] = useState(new Date().getFullYear());

  // URL da API da ESPN - não precisa de chave!
  const espnApiUrl = "https://site.api.espn.com/apis/site/v2/sports/soccer/bra.1/standings";

  const fetchStandings = async ( ) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(espnApiUrl);
      
      if (!response.ok) {
        throw new Error(`Erro na API da ESPN: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.children?.[0]?.standings?.entries) {
        throw new Error(`Dados não encontrados no formato esperado na API da ESPN.`);
      }

      setLeagueName(data.name);
      setSeason(data.season.year);

      // Processa os dados da ESPN para o formato que o nosso componente espera
      const processedData: ProcessedStanding[] = data.children[0].standings.entries.map((entry: EspnTeamStanding) => {
        const getStat = (shortName: string) => entry.stats.find(s => s.shortDisplayName === shortName)?.value ?? 0;
        
        return {
          rank: getStat('RANK'),
          team: {
            id: entry.team.id,
            name: entry.team.displayName,
            logo: entry.team.logos[0].href,
          },
          points: getStat('PTS'),
          all: {
            played: getStat('GP'),
            win: getStat('W'),
            draw: getStat('D'),
            lose: getStat('L'),
          },
          goalsDiff: getStat('GD'),
        };
      });

      setStandings(processedData);
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Erro ao buscar classificação:', err);
      setError('Não foi possível carregar a classificação. Verifique a conexão ou tente mais tarde.');
      // Limpa os dados antigos em caso de erro
      setStandings([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStandings();
  }, []);

  // O resto do componente (a parte visual) continua exatamente o mesmo
  // ... (código da tabela, botões, etc.)
  const getRowClass = (rank: number) => {
    if (rank >= 1 && rank <= 4) return 'bg-blue-50 border-l-4 border-blue-500'; // Libertadores
    if (rank >= 5 && rank <= 6) return 'bg-indigo-50 border-l-4 border-indigo-500'; // Pré-Libertadores
    if (rank >= 7 && rank <= 12) return 'bg-green-50 border-l-4 border-green-500'; // Sul-Americana
    if (rank >= 17) return 'bg-red-50 border-l-4 border-red-500'; // Rebaixamento
    return '';
  };

  const displayedStandings = showAll ? standings : standings.slice(0, 3);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
          <Trophy className="text-yellow-600" size={18} />
          {leagueName} - {season}
        </h3>
        
        <button
          onClick={fetchStandings}
          disabled={isLoading}
          className="text-gray-500 hover:text-yellow-600 transition-colors disabled:opacity-50"
          title="Atualizar classificação"
        >
          <RefreshCw className={`${isLoading ? 'animate-spin' : ''}`} size={16} />
        </button>
      </div>
      
      {error && !isLoading && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">{error}</p>
        </div>
      )}
      
      {isLoading ? (
        <div className="flex items-center justify-center h-32 text-gray-400">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600 mx-auto mb-2"></div>
            <p className="text-sm">Carregando classificação...</p>
          </div>
        </div>
      ) : (
        standings.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">#</th>
                    <th className="text-left py-2 px-2 font-semibold text-gray-700">Time</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">Pts</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">J</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">V</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">E</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">D</th>
                    <th className="text-center py-2 px-1 font-semibold text-gray-700">SG</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedStandings.map((team) => (
                    <tr key={team.team.id} className={`${getRowClass(team.rank)} hover:bg-gray-50 transition-colors`}>
                      <td className="text-center py-2 px-1 font-bold text-gray-900">{team.rank}</td>
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-2">
                          <img 
                            src={team.team.logo} 
                            alt={team.team.name}
                            className="w-5 h-5 object-contain"
                          />
                          <span className="font-medium text-gray-900 truncate">{team.team.name}</span>
                        </div>
                      </td>
                      <td className="text-center py-2 px-1 font-bold text-gray-900">{team.points}</td>
                      <td className="text-center py-2 px-1 text-gray-600">{team.all.played}</td>
                      <td className="text-center py-2 px-1 text-green-600 font-medium">{team.all.win}</td>
                      <td className="text-center py-2 px-1 text-yellow-600 font-medium">{team.all.draw}</td>
                      <td className="text-center py-2 px-1 text-red-600 font-medium">{team.all.lose}</td>
                      <td className={`text-center py-2 px-1 font-medium ${team.goalsDiff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {team.goalsDiff > 0 ? '+' : ''}{team.goalsDiff}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {standings.length > 3 && (
              <button
                onClick={() => setShowAll(!showAll)}
                className="w-full mt-4 bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                {showAll ? 'Mostrar Menos' : 'Ver Classificação Completa'}
              </button>
            )}

            {/* Legenda */}
            <div className="mt-4 pt-3 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded"></div><span className="text-gray-600">Libertadores</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-500 rounded"></div><span className="text-gray-600">Pré-Libertadores</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded"></div><span className="text-gray-600">Sul-Americana</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded"></div><span className="text-gray-600">Rebaixamento</span></div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Fonte: ESPN</span>
                {lastUpdate && (
                  <span>Atualizado: {lastUpdate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                )}
              </div>
            </div>
          </>
        ) : null
      )}
    </div>
  );
};
