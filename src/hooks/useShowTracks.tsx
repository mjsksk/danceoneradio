import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface ShowTrack {
  id: string;
  episode_number: number;
  track_order: number;
  artist: string;
  title: string;
  album: string | null;
  duration_seconds: number | null;
  played_at: string | null;
  amazon_url: string | null;
  beatport_url: string | null;
  apple_music_url: string | null;
}

const showTracksCache = new Map<number, ShowTrack[]>();

export const useShowTracks = (episodeNumber: number | null) => {
  const [tracks, setTracks] = useState<ShowTrack[]>(() =>
    episodeNumber !== null ? (showTracksCache.get(episodeNumber) ?? []) : [],
  );
  const [loading, setLoading] = useState(() =>
    episodeNumber !== null ? !showTracksCache.has(episodeNumber) : false,
  );

  useEffect(() => {
    if (episodeNumber === null) {
      setTracks([]);
      setLoading(false);
      return;
    }

    const cached = showTracksCache.get(episodeNumber);
    if (cached) {
      setTracks(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    const fetchTracks = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('show_tracks')
        .select('*')
        .eq('episode_number', episodeNumber)
        .order('track_order', { ascending: true });

      if (cancelled) return;
      if (!error && data) {
        const rows = data as ShowTrack[];
        showTracksCache.set(episodeNumber, rows);
        setTracks(rows);
      }
      setLoading(false);
    };

    fetchTracks();
    return () => {
      cancelled = true;
    };
  }, [episodeNumber]);

  return { tracks, loading };
};
