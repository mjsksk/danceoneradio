import type { ShowTrack } from '@/hooks/useShowTracks';

export function parseCueTimeToSeconds(cueTime: string): number | null {
  const trimmed = cueTime.trim();
  if (!trimmed) return null;

  const parts = trimmed.split(':');
  if (parts.length !== 2 && parts.length !== 3) return null;

  const nums = parts.map((part) => (/^\d+$/.test(part) ? Number(part) : NaN));
  if (nums.some((n) => !Number.isInteger(n) || n < 0)) return null;

  if (parts.length === 2) {
    const [minutes, seconds] = nums;
    if (minutes === undefined || seconds === undefined || seconds >= 60) return null;
    return minutes * 60 + seconds;
  }

  const [hours, minutes, seconds] = nums;
  if (hours === undefined || minutes === undefined || seconds === undefined) return null;
  if (minutes >= 60 || seconds >= 60) return null;
  return hours * 3600 + minutes * 60 + seconds;
}

export function getActiveTrackIndex(currentTimeSeconds: number, cueTimes?: string[]): number {
  if (!cueTimes || cueTimes.length === 0) return -1;
  if (!Number.isFinite(currentTimeSeconds) || currentTimeSeconds < 0) return -1;

  let activeIndex = -1;
  for (let i = 0; i < cueTimes.length; i += 1) {
    const cue = cueTimes[i];
    if (cue === undefined) continue;
    const startSeconds = parseCueTimeToSeconds(cue);
    if (startSeconds !== null && startSeconds <= currentTimeSeconds) {
      activeIndex = i;
    }
  }

  return activeIndex;
}

export function getActiveShowTrack(
  tracks: ShowTrack[],
  currentTimeSeconds: number,
  cueTimes?: string[],
): ShowTrack | null {
  const activeIndex = getActiveTrackIndex(currentTimeSeconds, cueTimes);
  if (activeIndex < 0) return null;
  return tracks.find((t) => t.track_order === activeIndex + 1) ?? tracks[activeIndex] ?? null;
}