import { toIcs } from '../../lib/retirement-calendar';

export const GET = () => new Response(toIcs(), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
