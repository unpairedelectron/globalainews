// /llms.txt: a plain-text map of the site for AI assistants and crawlers (llmstxt.org).
import { SITE, CATEGORIES } from '../site.config';
import { getArticles, articlePath, absolute, category } from '../lib/articles';

export async function GET() {
  const all = await getArticles();
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'Every article cites its primary sources in a numbered list at the end. Editorial standards: ' + absolute('/editorial-policy/'),
    '',
  ];
  for (const [key, c] of Object.entries(CATEGORIES)) {
    const items = all.filter((a) => a.data.category === key && !a.data.noindex);
    if (!items.length) continue;
    lines.push(`## ${c.name}`, '');
    for (const a of items) lines.push(`- [${a.data.title}](${absolute(articlePath(a))}): ${a.data.description}`);
    lines.push('');
  }
  lines.push('## Tools and trackers', '',
    `- [AI model retirement tracker](${absolute('/trackers/model-retirements/')}): OpenAI and Anthropic model and API shutdown dates with replacements`,
    `- [AI token cost calculator](${absolute('/tools/token-cost-calculator/')}): token counts and API cost, with measured token premiums for 10 Indian languages`,
    `- [Open datasets (CSV/JSON, CC BY 4.0)](${absolute('/datasets/')}): model retirements, India GPU prices, Indian-language token premium, Big Tech capex`,
    `- [Big Tech AI capex tracker](${absolute('/trackers/ai-capex/')})`, `- [India AI tracker](${absolute('/trackers/india-ai/')})`, `- [India GPU price tracker](${absolute('/trackers/gpu-prices/')}): per-hour H100, H200, B200, B300, A100, RTX PRO 6000 and L40S prices from IndiaAI, Indian clouds and hyperscaler India regions`, '');
  lines.push('## About', '', `- [AI glossary](${absolute('/glossary/')})`, `- [About us](${absolute('/about-us/')})`, `- [Editorial policy](${absolute('/editorial-policy/')})`, `- [Contact](${absolute('/contact-us/')})`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
