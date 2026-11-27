import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { NewsItem } from "../../lib/content";
import { cn } from "../../lib/utils";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const isoDate = (date: Date) => date.toISOString().slice(0, 10);
const monthOf = (date: string) => `${date.slice(0, 7)}-01`;
const fromIso = (date: string) => new Date(`${date}T00:00:00Z`);

export function EventCalendar({ events, today }: { events: NewsItem[]; today: string }) {
  const [month, setMonth] = useState(() => monthOf(today));
  const first = fromIso(month);
  const monthLabel = monthFormat.format(first);
  const year = first.getUTCFullYear();
  const monthIndex = first.getUTCMonth();
  const leading = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const weeks = Math.ceil((leading + days) / 7);
  const monthEvents = events.filter((event) => monthOf(event.date) === month).sort((a, b) => a.date.localeCompare(b.date));
  const eventsByDate = new Map<string, string[]>();
  for (const event of monthEvents) {
    eventsByDate.set(event.date, [...(eventsByDate.get(event.date) ?? []), event.title]);
  }
  const next = events.reduce<NewsItem | undefined>((earliest, event) =>
    event.date >= today && (!earliest || event.date < earliest.date) ? event : earliest, undefined);

  function showMonth(date: string) {
    setMonth(monthOf(date));
  }

  function moveMonth(step: number) {
    showMonth(isoDate(new Date(Date.UTC(year, monthIndex + step, 1))));
  }

  return (
    <div className="rounded-[20px] border border-navy/15 bg-white soft-shadow">
      <div className="flex items-center justify-between gap-1 rounded-t-[19px] bg-navy-deep p-3 text-white sm:px-5">
        <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/15">
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <h3 id="event-calendar-month" className="text-center text-xl text-white sm:text-3xl" aria-live="polite">{monthLabel}</h3>
        <button type="button" onClick={() => moveMonth(1)} aria-label="Next month" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/15">
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="px-2 pt-2 sm:px-4">
        <table aria-labelledby="event-calendar-month" className="w-full table-fixed border-separate border-spacing-0 text-center">
          <thead>
            <tr>
              {weekdays.map((day) => (
                <th key={day} scope="col" className="border-b border-navy/10 py-2 font-display text-xs uppercase tracking-wide text-navy sm:text-sm">
                  <span className="sr-only">{day}</span><span aria-hidden>{day.slice(0, 3)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: weeks }, (_, week) => (
              <tr key={week}>
                {weekdays.map((weekday, column) => {
                  const day = week * 7 + column - leading + 1;
                  if (day < 1 || day > days) return <td key={weekday} aria-label="Outside this month" />;
                  const date = `${month.slice(0, 8)}${String(day).padStart(2, "0")}`;
                  const isToday = date === today;
                  const eventTitles = eventsByDate.get(date)?.join(", ");
                  const dayClass = "mx-auto grid h-10 w-full max-w-12 place-items-center rounded-lg font-display text-base leading-none sm:h-12 sm:text-lg";
                  return (
                    <td key={weekday} className="px-px py-0.5 sm:px-1">
                      <time
                        dateTime={date}
                        title={eventTitles}
                        aria-current={isToday ? "date" : undefined}
                        className={cn(dayClass, eventTitles ? "relative bg-gold/25 pb-2.5 text-navy" : isToday ? "bg-blue/10 text-navy" : "text-ink/80", isToday && "ring-1 ring-inset ring-navy")}
                      >
                        {day}
                        {eventTitles && (
                          <>
                            <span aria-hidden className="absolute bottom-1.5 h-1.5 w-1.5 rounded-full bg-gold-ink" />
                            <span className="sr-only">: {eventTitles}</span>
                          </>
                        )}
                      </time>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 pb-3 pt-2 sm:px-5">
        <span className="inline-flex items-center gap-2 text-sm text-navy"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold-ink" /> Event date</span>
        <div className="flex flex-wrap gap-1">
          <button type="button" onClick={() => showMonth(today)} className="min-h-10 rounded-lg px-2 font-display text-[13px] uppercase tracking-wide text-navy hover:bg-cream">Today</button>
          {next && (
            <button type="button" onClick={() => showMonth(next.date)} className="min-h-10 rounded-lg px-2 font-display text-[13px] uppercase tracking-wide text-navy hover:bg-cream">Next event</button>
          )}
        </div>
      </div>
    </div>
  );
}
