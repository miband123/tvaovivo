import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import { Play, Pause, VolumeX, Volume2, Radio } from 'lucide-react';

export const CompactRadioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // URL real da Rádio Cultura FM 97.3 de Chapadão do Sul - MS
  const radioStreamUrl = 'https://s25.maxcast.com.br:8108/live?1757652232943';

  const handlePlayPause = () => {
    console.log(`🎛️ Rádio: ${isPlaying ? 'Pausando' : 'Iniciando'} reprodução`);
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setIsLoading(true);
    }
  };

  const handleMute = () => {
    console.log(`🔇 Rádio: ${isMuted ? 'Desmutando' : 'Mutando'} áudio`);
    setIsMuted(!isMuted);
  };

  const handleReady = () => {
    setIsLoading(false);
    console.log('🎵 Rádio: Stream carregado e pronto');
  };

  const handleError = () => {
    setIsLoading(false);
    console.error('❌ Rádio: Erro ao carregar o stream da rádio');
  };

  const handleBuffer = () => {
    console.log('⏳ Rádio: Entrando em buffer...');
  };

  const handleBufferEnd = () => {
    console.log('✅ Rádio: Buffer finalizado, reproduzindo');
  };

  const handleStart = () => {
    console.log('▶️ Rádio: Reprodução iniciada');
  };

  const handleProgress = (state: any) => {
    console.log('📊 Rádio: Progresso -', state);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg shadow-md">
      {/* Hidden ReactPlayer for audio streaming */}
      <div className="hidden">
        <ReactPlayer
          url={radioStreamUrl}
          playing={isPlaying}
          muted={isMuted}
          volume={0.8}
          width="0"
          height="0"
          onReady={handleReady}
          onError={handleError}
          onBuffer={handleBuffer}
          onBufferEnd={handleBufferEnd}
          onStart={handleStart}
          onProgress={handleProgress}
          config={{
            file: {
              forceAudio: true,
              attributes: {
                crossOrigin: 'anonymous'
              }
            }
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        {/* Radio Info */}
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <Radio className="text-white" size={16} />
          </div>
          <div>
            <div className="text-sm font-bold">Rádio Cultura FM 97.3</div>
            <div className="text-xs text-blue-100">
              {isPlaying ? 'Tocando: Programação ao vivo' : 'Rádio parada'}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <div className="text-xs text-white/80 hidden sm:block">
            Chapadão do Sul - MS
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePlayPause}
              disabled={isLoading}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : isPlaying ? (
                <Pause size={16} />
              ) : (
                <Play size={16} />
              )}
            </button>

            <button
              onClick={handleMute}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Stream URL Notice - Only show when not playing */}
    </div>
  );
};