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

// Curly quotes everywhere, and short hyphenated words in headings ("Drop-In", "GPU-hour") and model
// names in code never break across lines. Scripts, code and attributes are left alone.
const PARTS = /<(script|style|pre|textarea|title|svg)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<[a-zA-Z\/!](?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+|</g;
const INLINE = /^<\/?(a|b|i|em|strong|span|sup|sub|small|mark|abbr|cite|q|time)\b/;
export function typeset(html: string): string {
  let before = '', code = 0, heading = 0;
  return html.replace(PARTS, (part) => {
    if (part[0] === '<') {
      if (/^<code\b/.test(part)) code++; else if (part === '</code>') { code--; before = 'x'; }
      else if (/^<h[1-4]\b/.test(part)) heading++; else if (/^<\/h[1-4]>/.test(part)) heading--;
      if (!INLINE.test(part) && !/^<\/?code\b/.test(part)) before = '';
      return part;
    }
    if (code) return /^[\w.\-]{6,26}$/.test(part) && part.includes('-') ? `<span class="nb">${part}</span>` : part;
    let out = part.replace(/&#39;|&apos;|'|&quot;|&#34;|"/g, (q, i: number) => {
      const prev = i ? part[i - 1] : before, open = !prev || /[\s(\[—–/“‘]/.test(prev);
      return /39|apos|'/.test(q) ? (open && !/^(\d\ds?\b)/.test(part.slice(i + q.length)) ? '‘' : '’') : open ? '“' : '”';
    });
    before = part.at(-1)!;
    if (heading) out = out.replace(/(?<![\w&-])(?=[\w-]{3,16}(?![\w-]))\w+(?:-\w+)+/g, '<span class="nb">$&</span>');
    return out;
  });
}

export const onRequest = defineMiddleware(async (_, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  return new Response(typeset(labelTables(await res.text())), { status: res.status, headers: res.headers });
});
