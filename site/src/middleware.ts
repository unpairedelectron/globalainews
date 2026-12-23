import { defineMiddleware } from 'astro:middleware';

// Runs at build time. Wide tables get class "stack" and every cell its column's name, so the
// stylesheet can show each row as a labelled card on a phone instead of cutting columns off.
const text = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const longest = (h: string) => text(h).length;

export function labelTables(html: string): string {
  // A blank corner cell still needs a name for screen readers.
  return html.replace(/<th([^>]*)>\s*<\/th>/g, '<th$1><span class="sr-only">Item</span></th>').replace(/<table([^>]*)>([\s\S]*?)<\/table>/g, (all, attrs: string, inner: string) => {
    const heads = [...(inner.match(/<thead[\s\S]*?<\/thead>/)?.[0] ?? '').matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((m) => text(m[1]).replace(/"/g, '&quot;'));
    if (heads.length < 3) return all;
    // Room a phone would need: each column's longest cell, up to a wrapped line of 16 characters.
    const need = heads.map((h) => Math.min(16, h.length));
    const body = inner.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/g, (row) => {
      if (row.includes('<th') && !row.includes('<td')) return row;
      let i = 0;
      return row.replace(/<(td|th)\b([^>]*)>([\s\S]*?)<\/\1>/g, (cell, tag: string, a: string, content: string) => {
        if (/colspan/.test(a)) return cell;
        const n = i++; need[n] = Math.max(need[n] ?? 0, Math.min(16, longest(content)));
        return `<${tag}${a} data-l="${heads[n] ?? ''}"><span>${content}</span></${tag}>`;
      });
    });
    if (!body.includes('data-l=') || need.reduce((s, n) => s + n, 0) < 30) return all;
    const cls = /class="/.test(attrs) ? attrs.replace('class="', 'class="stack ') : `${attrs} class="stack"`;
    return `<table${cls}>${body}</table>`;
  });
}

export const onRequest = defineMiddleware(async (_, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  return new Response(labelTables(await res.text()), { status: res.status, headers: res.headers });
});
