import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export interface NewsletterDraft {
  id: string;
  episode_number: number;
  subject: string;
  content: string;
  status: 'draft' | 'sent' | 'dismissed';
  created_at: string;
  updated_at: string;
}

interface DraftResponse {
  drafts: NewsletterDraft[];
  result?: 'created' | 'exists' | 'no-audio' | 'no-episode';
  episode_number?: number | null;
}

export const DRAFTS_QUERY_KEY = ['newsletter-drafts'];

type DraftRequest =
  | { action: 'list' | 'check' }
  | { action: 'save'; id: string; subject: string; content: string }
  | { action: 'status'; id: string; status: NewsletterDraft['status'] };

/** Drafts live behind an admin-checked function; the browser has no direct access to them. */
export const requestDrafts = async (body: DraftRequest): Promise<DraftResponse> => {
  const { data, error } = await supabase.functions.invoke('newsletter-draft-mario', { body });
  if (error) throw new Error(error.message || 'Could not reach newsletter drafts');
  return data as DraftResponse;
};

const STATUS_LABEL: Record<NewsletterDraft['status'], string> = { draft: 'Draft', sent: 'Sent', dismissed: 'Dismissed' };

const checkMessage = (res: DraftResponse): string => {
  switch (res.result) {
    case 'created':
      return `Draft prepared for episode ${res.episode_number}. Open it to review.`;
    case 'exists':
      return `Episode ${res.episode_number} already has a draft.`;
    case 'no-audio':
      return `Episode ${res.episode_number} has no official audio yet, so no draft was made.`;
    default:
      return 'No new show found in the feed.';
  }
};

interface Props {
  activeDraftId: string | null;
  onOpen: (draft: NewsletterDraft) => void;
  disabled?: boolean;
}

const NewsletterDrafts = ({ activeDraftId, onOpen, disabled }: Props) => {
  const queryClient = useQueryClient();

  // Opening the Newsletter section is what looks for a new show; nothing runs on a timer.
  const { data, isLoading, isError } = useQuery({
    queryKey: DRAFTS_QUERY_KEY,
    queryFn: () => requestDrafts({ action: 'check' }),
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const check = useMutation({
    mutationFn: () => requestDrafts({ action: 'check' }),
    onSuccess: (res) => {
      queryClient.setQueryData(DRAFTS_QUERY_KEY, res);
      toast.success(checkMessage(res));
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const setStatus = useMutation({
    mutationFn: (vars: { id: string; status: NewsletterDraft['status'] }) => requestDrafts({ action: 'status', ...vars }),
    onSuccess: (res) => queryClient.setQueryData(DRAFTS_QUERY_KEY, res),
    onError: (e: Error) => toast.error(e.message),
  });

  const drafts = data?.drafts ?? [];

  return (
    <section aria-label="Show newsletter drafts" className="rounded-lg border border-border/50 bg-muted/20 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <h3 className="font-['Orbitron'] text-sm text-muted-foreground">Show Drafts</h3>
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={() => check.mutate()} disabled={check.isPending || disabled}>
          {check.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          Check for new show
        </Button>
      </div>

      {isLoading ? (
        <p className="font-['Rajdhani'] text-sm text-muted-foreground">Looking for a new show…</p>
      ) : isError ? (
        <p className="font-['Rajdhani'] text-sm text-destructive">Drafts could not be loaded. Try "Check for new show".</p>
      ) : drafts.length === 0 ? (
        <p className="font-['Rajdhani'] text-sm text-muted-foreground">
          No drafts yet. A draft appears here when a new Future Dance Anthems show is posted. Nothing is sent until you send it.
        </p>
      ) : (
        <ul className="space-y-2">
          {drafts.map((draft) => (
            <li
              key={draft.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-md border p-3 ${
                draft.id === activeDraftId ? 'border-primary/60 bg-primary/5' : 'border-border/50'
              }`}
            >
              <div className="min-w-0">
                <p className="truncate font-['Rajdhani'] font-semibold">{draft.subject}</p>
                <p className="font-['Rajdhani'] text-xs text-muted-foreground">
                  Episode {draft.episode_number} · created {new Date(draft.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={draft.status === 'draft' ? 'default' : 'secondary'} className="font-['Rajdhani']">
                  {STATUS_LABEL[draft.status]}
                </Badge>
                <Button size="sm" variant="outline" onClick={() => onOpen(draft)} disabled={disabled} aria-label={`Open draft for episode ${draft.episode_number}`}>
                  Open
                </Button>
                {draft.status === 'draft' ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setStatus.mutate({ id: draft.id, status: 'dismissed' })}
                    disabled={setStatus.isPending || disabled}
                    aria-label={`Dismiss draft for episode ${draft.episode_number}`}
                  >
                    Dismiss
                  </Button>
                ) : draft.status === 'dismissed' ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setStatus.mutate({ id: draft.id, status: 'draft' })}
                    disabled={setStatus.isPending || disabled}
                    aria-label={`Restore draft for episode ${draft.episode_number}`}
                  >
                    Restore
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default NewsletterDrafts;
