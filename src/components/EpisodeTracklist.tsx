import { Card } from '@/components/ui/card';
import { useShowTracks } from '@/hooks/useShowTracks';
import { Skeleton } from '@/components/ui/skeleton';
import TrackAffiliateLinks from '@/components/TrackAffiliateLinks';
import { Radio, Play } from 'lucide-react';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext';
import { EPISODE_CUE_TIMES } from '@/data/episodeCueTimes';
import { getActiveShowTrack, parseCueTimeToSeconds } from '@/utils/episodeTrackTiming';

interface EpisodeTracklistProps {
  episodeNumber: number;
  cueTimes?: string[];
  onSelectCueTime?: (seconds: number) => void;
}

const EpisodeTracklist = ({ episodeNumber, cueTimes, onSelectCueTime }: EpisodeTracklistProps) => {
  const { tracks, loading } = useShowTracks(episodeNumber);
  const audioPlayer = useAudioPlayer();
  const resolvedCueTimes = cueTimes ?? EPISODE_CUE_TIMES[episodeNumber];
  const isCurrentEpisode = audioPlayer.source === 'episode' && audioPlayer.episodeInfo?.number === episodeNumber;
  const activeTrack = isCurrentEpisode
    ? getActiveShowTrack(tracks, audioPlayer.currentTime, resolvedCueTimes)
    : null;

  const handleCueClick = (seconds: number) => {
    if (onSelectCueTime) {
      onSelectCueTime(seconds);
      return;
    }
    if (isCurrentEpisode) {
      audioPlayer.seek(seconds);
      if (!audioPlayer.isPlaying && !audioPlayer.isLoading) {
        audioPlayer.resume();
      }
    }
  };

  if (loading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (tracks.length === 0) return null;

  return (
    <section className="py-6 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-['Orbitron'] font-bold mb-4 sm:mb-8 text-center">
            <span className="text-neon-purple">Track Listing</span>
          </h2>

          {activeTrack && (
            <div
              data-testid="tracklist-now-playing"
              className="mb-4 sm:mb-6 rounded-xl border border-neon/40 bg-neon/10 px-4 py-3 flex items-center gap-3 shadow-[0_0_20px_hsl(var(--cyber-blue)/0.15)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neon shrink-0">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Now Playing
              </span>
              <p className="text-xs sm:text-sm font-medium text-primary truncate">
                <span className="text-muted-foreground mr-1.5">#{activeTrack.track_order}</span>
                {activeTrack.artist} — {activeTrack.title}
              </p>
            </div>
          )}

          <div className="grid gap-3">
            {tracks.map((track) => {
              const cueLabel = resolvedCueTimes?.[track.track_order - 1];
              const cueSeconds = cueLabel ? parseCueTimeToSeconds(cueLabel) : null;
              const isActive = activeTrack?.id === track.id;
              const canSeek = cueSeconds !== null && (Boolean(onSelectCueTime) || isCurrentEpisode);

              return (
                <Card
                  key={track.id}
                  aria-current={isActive ? 'true' : undefined}
                  data-active-track={isActive ? 'true' : 'false'}
                  className={`card-cyber p-2 sm:p-4 hover:scale-[1.01] transition-all duration-200 group ${
                    isActive
                      ? 'border-neon bg-neon/10 shadow-[0_0_24px_hsl(var(--cyber-blue)/0.25)] ring-1 ring-neon/50'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-4">
                    <div
                      className={`w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-['Orbitron'] font-bold text-xs sm:text-sm shrink-0 border transition-colors ${
                        isActive
                          ? 'bg-neon text-background border-neon shadow-[0_0_14px_hsl(var(--cyber-blue)/0.6)]'
                          : 'bg-gradient-to-br from-neon/20 to-neon-purple/20 border-neon/30 text-neon'
                      }`}
                    >
                      {track.track_order}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-xs sm:text-sm font-semibold transition-colors break-words sm:truncate ${
                            isActive ? 'text-neon' : 'text-primary group-hover:text-neon'
                          }`}
                        >
                          {track.title}
                        </h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-neon/20 border border-neon/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neon shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
                            Playing
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground break-words sm:truncate">
                        {track.artist}
                      </p>
                      {cueLabel && (
                        canSeek && cueSeconds !== null ? (
                          <button
                            type="button"
                            onClick={() => handleCueClick(cueSeconds)}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-neon/90 hover:text-neon underline-offset-2 hover:underline tabular-nums"
                            aria-label={`Jump to ${track.title} at ${cueLabel}`}
                          >
                            <Play className="w-3 h-3" />
                            {cueLabel}
                          </button>
                        ) : (
                          <p className="text-xs text-muted-foreground mt-1 tabular-nums">{cueLabel}</p>
                        )
                      )}
                      <div className="sm:hidden">
                        <TrackAffiliateLinks title={track.title} artist={track.artist} variant="mobile" />
                      </div>
                    </div>

                    <div className="hidden sm:block">
                      <TrackAffiliateLinks title={track.title} artist={track.artist} />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EpisodeTracklist;
