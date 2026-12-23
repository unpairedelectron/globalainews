// The shutdown dates as an iCalendar feed (RFC 5545) people can subscribe to.
// UIDs leave the date out, so a moved date updates the event in place.
import { RETIREMENTS, SOURCES } from '../data/retirements';
import { SITE } from '../site.config';

const esc = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
const compact = (d: string) => d.replaceAll('-', '');
const nextDay = (d: string) => new Date(Date.parse(`${d}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);

// Lines may hold at most 75 bytes; longer ones continue after CRLF + space.
function fold(line: string) {
  const out: string[] = []; let cur = '', size = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (size + n > 75) { out.push(cur); cur = ' '; size = 1; }
    cur += ch; size += n;
  }
  return [...out, cur].join('\r\n');
}

export function toIcs() {
  const page = `${SITE.url}/trackers/model-retirements/`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${SITE.name}//AI model shutdowns//EN`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:AI model shutdowns', 'NAME:AI model shutdowns', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'];
  for (const r of RETIREMENTS.filter((x) => x.dateKind === 'shutdown' && x.date)) {
    const [first, ...rest] = r.what;
    const move = r.replacement === '—' ? '' : `Replacement: ${r.replacement}\n`;
    lines.push('BEGIN:VEVENT',
      `UID:${`${r.vendor}-${first}`.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-|-$/g, '')}@globalainews.in`,
      `DTSTAMP:${compact(r.checked)}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(r.date)}`, `DTEND;VALUE=DATE:${compact(nextDay(r.date))}`,
      `SUMMARY:${esc(`${r.vendor} ${r.vendor === 'Anthropic' ? 'retirement' : 'shutdown'}: ${first}${rest.length ? ` + ${rest.length} more` : ''}`)}`,
      `DESCRIPTION:${esc(`${r.what.join(', ')}\n${move}Source: ${SOURCES[r.source].url}\nAll dates: ${page}`)}`,
      `URL:${page}`, 'TRANSP:TRANSPARENT', 'END:VEVENT');
  }
  return [...lines, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
