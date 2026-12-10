import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createStageScene, type StageLevels } from '@/components/stage/createStageScene';
import { Play, Pause, ArrowLeft, Maximize2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import { useLiveRadioPlayer } from '@/hooks/useLiveRadioPlayer';
import { useLiveEqVisualizer } from '@/hooks/useLiveEqVisualizer';
import { useNoAds } from '@/hooks/useNoAds';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext';
import { PRIMARY_STREAM_URLS } from '@/config/streamUrls';

const Stage = () => {
  const audioPlayer = useAudioPlayer();
  const { isPlaying, isLoading, handlePlayPause, streamTitle } = useLiveRadioPlayer([...PRIMARY_STREAM_URLS]);
  const { frequencyData } = useLiveEqVisualizer({ audioRef: audioPlayer.audioRef, isActive: audioPlayer.isPlaying });
  const levels = useRef<StageLevels>({ bars: [], bass: 0, mid: 0, high: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stageFailed, setStageFailed] = useState<string | null>(null);
  const [showUi, setShowUi] = useState(true);
  const hideTimer = useRef<number | null>(null);

  useEffect(() => {
    // frequencyData heights are 12–70 px; normalize to 0–1
    const bars = frequencyData.map((h) => Math.max(0, (h - 12) / 58));
    const avg = (a: number, b: number) => bars.slice(a, b).reduce((s, v) => s + v, 0) / Math.max(1, b - a);
    levels.current = { bars, bass: avg(0, 8), mid: avg(8, 32), high: avg(32, 64) };
  }, [frequencyData]);

  useEffect(() => {
    if (!canvasRef.current) return;
    try {
      const stage = createStageScene(canvasRef.current, () => levels.current);
      return () => stage.dispose();
    } catch (error) {
      console.warn('Live Stage could not start', error);
      setStageFailed(error instanceof Error ? error.message : String(error));
    }
  }, []);

  const pokeUi = () => {
    setShowUi(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setShowUi(false), 3500);
  };

  useNoAds(true, 'stage');

  useEffect(() => {
    pokeUi();
    return () => { if (hideTimer.current) window.clearTimeout(hideTimer.current); };
  }, []);

  const goFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  };

  const title = (streamTitle || 'Dance One Radio').replace(/&amp;/g, '&');

  return (
    <div className="fixed inset-0 z-[60] bg-background" onMouseMove={pokeUi} onTouchStart={pokeUi}>
      <SEO
        title="Live Stage Visualizer | Dance One Radio"
        description="Watch Dance One Radio come alive on a 3D audio-reactive stage. Lights, beams and bars move to the live electronic music stream."
        url="https://danceoneradio.com/stage"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {stageFailed !== null && (
        <div className="absolute inset-0 flex items-center justify-center px-8 text-center">
          <div className="max-w-sm">
            <p className="text-sm text-muted-foreground">This device can't show the 3D stage, but the radio still plays — press play below.</p>
            {stageFailed && <p className="mt-3 break-words text-xs text-muted-foreground/70">Reason: {stageFailed.slice(0, 160)}</p>}
          </div>
        </div>
      )}

      <div className={`pointer-events-none absolute inset-0 flex flex-col justify-between p-4 transition-opacity duration-700 sm:p-6 ${showUi || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center justify-between gap-3">
          <Button asChild variant="ghost" size="icon" className="pointer-events-auto h-11 w-11 rounded-full border border-border/40 bg-background/30 backdrop-blur-xl" aria-label="Back to site">
            <Link to="/"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div className="flex items-center gap-2 rounded-full border border-border/40 bg-background/30 px-4 py-2 backdrop-blur-xl">
            <span className={`h-2 w-2 rounded-full ${isPlaying ? 'animate-pulse bg-destructive' : 'bg-muted-foreground'}`} />
            <span className="font-['Orbitron'] text-[11px] font-bold uppercase tracking-[0.35em] text-foreground">Live Stage</span>
          </div>
          <Button variant="ghost" size="icon" onClick={goFullscreen} className="pointer-events-auto h-11 w-11 rounded-full border border-border/40 bg-background/30 backdrop-blur-xl" aria-label="Full screen">
            <Maximize2 className="h-5 w-5" />
          </Button>
        </div>

        <div className="pointer-events-auto mx-auto flex w-full max-w-3xl items-center gap-4 rounded-full border border-border/40 bg-background/35 py-2.5 pl-2.5 pr-6 shadow-2xl backdrop-blur-2xl sm:gap-5">
          <Button
            onClick={handlePlayPause}
            size="icon"
            aria-label={isPlaying ? 'Pause' : 'Start the show'}
            className="h-14 w-14 shrink-0 rounded-full bg-neon-purple text-primary-foreground shadow-[0_0_30px_hsl(var(--electric-purple)/0.6)] transition-transform hover:scale-105 hover:bg-neon-purple"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Play className="ml-0.5 h-6 w-6" />}
          </Button>
          <div className="min-w-0 flex-1">
            <p className="font-['Orbitron'] text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              {isPlaying ? 'Now playing · Dance One Radio' : isLoading ? 'Connecting…' : 'Press play to start the show'}
            </p>
            <p className="truncate font-['Orbitron'] text-sm font-bold text-foreground sm:text-lg">{title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage;
