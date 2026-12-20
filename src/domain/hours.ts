/** After-hours from configured timezone + "HH:MM - HH:MM" weekday hours,
 *  replacing the static isCurrentlyOpen boolean (audit §5). Weekends closed
 *  unless hours say otherwise in a future contract version. */
export function isOpenNow(timezone: string, weekdayHours: string, now = new Date()): boolean {
  const m = weekdayHours.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
  if (!m) return false;
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: timezone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find(p => p.type === t)?.value ?? '';
  if (['Sat','Sun'].includes(get('weekday'))) return false;
  const mins = Number(get('hour')) * 60 + Number(get('minute'));
  return mins >= Number(m[1]) * 60 + Number(m[2]) && mins < Number(m[3]) * 60 + Number(m[4]);
}
