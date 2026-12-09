// Decides when a freshly published version may refresh the open page.
// A refresh must never interrupt a listener: once they have touched the page
// or audio is running, the refresh waits until the tab is in the background
// with nothing playing (otherwise the next normal page load picks it up).

export interface UpdateReloadSituation {
  /** The visitor has clicked, tapped or typed on this page load. */
  userInteracted: boolean;
  /** Any audio on the page is playing or trying to play. */
  audioActive: boolean;
  /** The tab is in the background. */
  pageHidden: boolean;
}

export type UpdateReloadDecision = 'reload-now' | 'wait';

export function decideUpdateReload(s: UpdateReloadSituation): UpdateReloadDecision {
  if (s.audioActive) return 'wait';
  if (!s.userInteracted) return 'reload-now';
  return s.pageHidden ? 'reload-now' : 'wait';
}
