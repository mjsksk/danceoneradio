import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
  calendarDateToKey,
  dateKeyToCalendarDate,
  findAdjacentShowDate,
  formatDateKey,
  getShowDateKeys,
  getStationDateKey,
} from '@/utils/showTimeline';

interface ShowDateNavigatorProps {
  selectedDate: string | null;
  availableDates: string[];
  resultCount: number;
  totalCount: number;
  isLoading: boolean;
  onSelectDate: (date: string | null) => void;
}

const fullDate = (date: string) =>
  formatDateKey(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

const ShowDateNavigator = ({
  selectedDate,
  availableDates,
  resultCount,
  totalCount,
  isLoading,
  onSelectDate,
}: ShowDateNavigatorProps) => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const selectedDayRef = useRef<HTMLButtonElement | null>(null);
  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const sortedDates = useMemo(() => getShowDateKeys(availableDates), [availableDates]);
  const latestDate = sortedDates.at(-1);
  const anchorDate = selectedDate ?? latestDate ?? getStationDateKey(new Date());
  const activeStripDate = sortedDates.includes(anchorDate) ? anchorDate : latestDate;
  const counts = useMemo(
    () =>
      availableDates.reduce<Record<string, number>>((acc, date) => {
        acc[date] = (acc[date] ?? 0) + 1;
        return acc;
      }, {}),
    [availableDates],
  );

  useEffect(() => {
    const strip = stripRef.current;
    const selected = selectedDayRef.current;
    if (!strip || !selected) return;
    const stripBox = strip.getBoundingClientRect();
    const selectedBox = selected.getBoundingClientRect();
    strip.scrollLeft +=
      selectedBox.left - stripBox.left - (stripBox.width - selectedBox.width) / 2;
  }, [selectedDate, activeStripDate]);

  const previousShowDate = findAdjacentShowDate(sortedDates, anchorDate, 'previous');
  const nextShowDate = findAdjacentShowDate(sortedDates, anchorDate, 'next');

  const moveShow = (direction: 'previous' | 'next') => {
    const date = direction === 'previous' ? previousShowDate : nextShowDate;
    if (date) onSelectDate(date);
  };

  const finishMouseDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    suppressClick.current = drag.moved;
    dragState.current = null;
    setIsDragging(false);
  };

  return (
    <section
      aria-label="Browse shows by date"
      className="mb-8 rounded-xl border border-primary/20 bg-card/60 p-4 backdrop-blur md:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">Browse by date</p>
          <h2 className="mt-1 font-['Orbitron'] text-lg font-bold text-primary md:text-xl">
            {selectedDate ? fullDate(selectedDate) : 'Latest shows'}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground font-['Rajdhani']">
            {selectedDate
              ? `${resultCount} ${resultCount === 1 ? 'show' : 'shows'} on this date`
              : `${totalCount} shows across the full archive`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {selectedDate && (
            <Button type="button" variant="ghost" size="sm" onClick={() => onSelectDate(null)}>
              All dates
            </Button>
          )}
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
                aria-label="Choose a show date"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                Calendar
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto border-primary/20 bg-card p-0" align="end">
              <Calendar
                mode="single"
                selected={selectedDate ? dateKeyToCalendarDate(selectedDate) : undefined}
                defaultMonth={dateKeyToCalendarDate(anchorDate)}
                disabled={(date) => !counts[calendarDateToKey(date)]}
                onSelect={(date) => {
                  if (date) onSelectDate(calendarDateToKey(date));
                  setCalendarOpen(false);
                }}
                initialFocus
                className="pointer-events-auto p-3"
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-10 w-10 shrink-0 border-primary/30"
          onClick={() => moveShow('previous')}
          disabled={!previousShowDate}
          aria-label="Previous show date"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div
          ref={stripRef}
          data-testid="show-date-strip"
          className={cn(
            'flex-1 cursor-grab select-none overflow-x-auto touch-pan-x touch-pan-y [scrollbar-width:thin]',
            isDragging && 'cursor-grabbing',
          )}
          onPointerDown={(event) => {
            if (event.pointerType === 'touch' || event.button !== 0) return;
            suppressClick.current = false;
            dragState.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startScrollLeft: event.currentTarget.scrollLeft,
              moved: false,
            };
          }}
          onPointerMove={(event) => {
            const drag = dragState.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            const deltaX = event.clientX - drag.startX;
            if (Math.abs(deltaX) > 4) {
              if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.setPointerCapture(event.pointerId);
              }
              drag.moved = true;
              setIsDragging(true);
              event.preventDefault();
            }
            if (drag.moved) {
              event.currentTarget.scrollLeft = drag.startScrollLeft - deltaX;
            }
          }}
          onPointerUp={finishMouseDrag}
          onPointerCancel={finishMouseDrag}
          onClickCapture={(event) => {
            if (!suppressClick.current) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }}
        >
          <div className={cn('flex min-w-max gap-2 pb-1', isDragging ? 'snap-none' : 'snap-x snap-mandatory')}>
            {sortedDates.map((date) => {
              const isSelected = selectedDate === date;
              const count = counts[date] ?? 0;
              return (
                <button
                  key={date}
                  ref={activeStripDate === date ? selectedDayRef : undefined}
                  type="button"
                  aria-pressed={isSelected}
                  aria-current={isSelected ? 'date' : undefined}
                  aria-label={`${fullDate(date)}${count ? `, ${count} ${count === 1 ? 'show' : 'shows'}` : ''}`}
                  onClick={() => onSelectDate(date)}
                  className={cn(
                    'flex w-[82px] shrink-0 snap-center flex-col items-center rounded-lg border px-2 py-3 transition-colors sm:w-[96px]',
                    isSelected
                      ? 'border-neon bg-gradient-to-b from-neon/20 to-neon-purple/20 text-foreground shadow-[0_0_18px_hsl(var(--neon)/0.16)]'
                      : 'border-primary/15 bg-background/30 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                  )}
                >
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    {formatDateKey(date, { weekday: 'short' })}
                  </span>
                  <span className={cn('mt-1 font-["Orbitron"] text-xl font-bold', isSelected && 'text-neon')}>
                    {formatDateKey(date, { day: 'numeric' })}
                  </span>
                  <span className="text-xs">{formatDateKey(date, { month: 'short' })}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-2 h-1.5 w-1.5 rounded-full',
                      count > 0 ? 'bg-neon-purple shadow-[0_0_8px_hsl(var(--neon-purple)/0.8)]' : 'bg-muted-foreground/20',
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-10 w-10 shrink-0 border-primary/30"
          onClick={() => moveShow('next')}
          disabled={!nextShowDate}
          aria-label="Next show date"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      <p className="mt-2 text-center text-xs text-muted-foreground font-['Rajdhani']">
        Drag, swipe, or use the arrows to browse show dates
      </p>

      {selectedDate && !isLoading && resultCount === 0 && (
        <div className="mt-4 rounded-lg border border-dashed border-primary/25 bg-background/30 p-4 text-center">
          <p className="text-sm text-muted-foreground">No shows on {fullDate(selectedDate)}.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!previousShowDate}
              onClick={() => previousShowDate && onSelectDate(previousShowDate)}
            >
              Previous show day
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!nextShowDate}
              onClick={() => nextShowDate && onSelectDate(nextShowDate)}
            >
              Next show day
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShowDateNavigator;
