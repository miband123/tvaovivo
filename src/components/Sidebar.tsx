import React from 'react';
import { WeatherData, HoroscopeSign, LotteryResult } from '../types/news';
import { CepeaApiQuotes } from './CepeaApiQuotes';
import { BrasileiroWidget } from './BrasileiroWidget';
import { Cloud, Sun, CloudRain, Star, DollarSign, TrendingUp } from 'lucide-react';

interface SidebarProps {
  weather: WeatherData;
  horoscope: HoroscopeSign[];
  lottery: LotteryResult[];
}

export const Sidebar: React.FC<SidebarProps> = ({ weather, horoscope, lottery }) => {
  const getWeatherIcon = (condition: string) => {
    if (condition.includes('Sol')) return <Sun className="text-yellow-500" size={20} />;
    if (condition.includes('Chuva')) return <CloudRain className="text-blue-500" size={20} />;
    return <Cloud className="text-gray-500" size={20} />;
  };

  return (
    <aside className="space-y-8">
      {/* Advertisement Space */}
      <div className="bg-gray-50 p-6 rounded-xl text-center border border-gray-200">
        <p className="text-gray-500 text-sm mb-2">Publicidade</p>
        <div className="bg-gray-200 h-40 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">Banner 300x250</span>
        </div>
      </div>

      {/* Weather Widget */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
          <Cloud size={18} />
          Clima - {weather.city}
        </h3>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-3xl font-bold text-blue-600">{weather.temperature}°</span>
            <p className="text-gray-600">{weather.condition}</p>
          </div>
          {getWeatherIcon(weather.condition)}
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-6">
          <div>Umidade: {weather.humidity}%</div>
          <div>Vento: {weather.windSpeed} km/h</div>
        </div>

        <div className="space-y-3">
          {weather.forecast.map((day, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-gray-600">{day.day}</span>
              <div className="flex items-center gap-2">
                {getWeatherIcon(day.condition)}
                <span className="font-semibold">{day.high}°/{day.low}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horoscope Widget */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
          <Star className="text-yellow-500" size={18} />
          Horóscopo de Hoje
        </h3>
        
        <div className="space-y-4">
          {horoscope.slice(0, 3).map((sign, index) => (
            <div key={index} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-purple-600">{sign.sign}</span>
                <span className="text-sm text-gray-500">Nº {sign.luckyNumber}</span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 mb-1">{sign.prediction}</p>
              <span className="text-sm text-gray-500">Cor: {sign.luckyColor}</span>
            </div>
          ))}
        </div>
        
        <button className="text-purple-600 hover:text-purple-700 font-medium mt-4">
          Ver todos os signos →
        </button>
      </div>

      {/* Lottery Results */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
          <DollarSign className="text-green-500" size={18} />
          Resultados das Loterias
        </h3>
        
        <div className="space-y-4">
          {lottery.map((result, index) => (
            <div key={index} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-green-600">{result.name}</span>
                <span className="text-sm text-gray-500">
                  {result.drawDate.toLocaleDateString('pt-BR')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {result.numbers.slice(0, 6).map((number, idx) => (
                  <span
                    key={idx}
                    className="bg-green-100 text-green-800 px-3 py-1 text-sm rounded-full font-bold"
                  >
                    {number.toString().padStart(2, '0')}
                  </span>
                ))}
              </div>
              <p className="text-sm font-medium text-gray-700">Prêmio: {result.prize}</p>
            </div>
          ))}
        </div>
        
        <button className="text-green-600 hover:text-green-700 font-medium mt-4">
          Ver mais resultados →
        </button>
      </div>

      {/* Most Read */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
          <TrendingUp className="text-red-500" size={18} />
          Mais Lidas
        </h3>
        
        <div className="space-y-4">
          {[
            { title: 'Brasil anuncia novo programa de investimentos', category: 'POLÍTICA', isState: false },
            { title: 'São Paulo inaugura complexo cultural', category: 'SÃO PAULO', isState: true },
            { title: 'TCU abre concurso com 20 vagas', category: 'BRASÍLIA', isState: true },
            { title: 'Festival de cinema bate recorde', category: 'RIO GRANDE DO SUL', isState: true },
            { title: 'Dólar fecha em alta após decisão do BC', category: 'ECONOMIA', isState: false }
          ].map((item, index) => (
            <div key={index} className="flex gap-3">
              <span className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                {index + 1}
              </span>
              <div className="flex-1">
                <div className="mb-1">
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    item.isState 
                      ? 'text-gray-700 bg-gray-50 border border-gray-300' 
                      : 'text-blue-600 bg-blue-50'
                  }`}>
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-700 line-clamp-2 hover:text-blue-600 cursor-pointer transition-colors leading-relaxed text-sm">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grain Quotes API */}
      <CepeaApiQuotes />

      {/* Brasileirão Widget */}
      <BrasileiroWidget />

      {/* Advertisement Space */}
      <div className="bg-gray-50 p-6 rounded-xl text-center border border-gray-200">
        <p className="text-gray-500 text-sm mb-2">Publicidade</p>
        <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">Banner 300x300</span>
        </div>
      </div>
    </aside>
  );
};