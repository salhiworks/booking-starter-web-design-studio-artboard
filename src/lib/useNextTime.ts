import { useEffect, useState } from 'react';
import { addDays, nextAvailableDay, todayInTimeZone } from '@profitstudio/booking-engine';
import type { Business, Service, Slot } from '@profitstudio/booking-engine';
import { engine } from './engine';

export interface NextTime {
  date: string;
  slot: Slot;
}

/**
 * The next time that is really free for one service, from the engine's own availability (never computed here).
 * Null while loading, when booking is off, or when nothing is free in the next `days` days (31 at most).
 */
export function useNextTime(business: Business | null, service: Service | null, days = 28): NextTime | null {
  const [next, setNext] = useState<{ key: string; value: NextTime | null } | null>(null);
  const open = business?.policies.onlineBookingEnabled ? business : null;
  const key = open && service ? `${service.id}:${todayInTimeZone(open.timezone)}` : null;

  useEffect(() => {
    if (!key) return;
    const [serviceId, today] = [key.slice(0, key.lastIndexOf(':')), key.slice(key.lastIndexOf(':') + 1)];
    let alive = true;
    void engine
      .getAvailability({ serviceId, from: today, to: addDays(today, Math.min(days, 31)) })
      .then((result) => {
        if (!alive) return;
        const day = result.ok ? nextAvailableDay(result.data.days) : null;
        setNext({ key, value: day && day.slots[0] ? { date: day.date, slot: day.slots[0] } : null });
      })
      .catch(() => alive && setNext({ key, value: null }));
    return () => {
      alive = false;
    };
  }, [key, days]);

  return next && next.key === key ? next.value : null;
}
