// Text and labels for the 3D section headers (src/components/SceneStage.astro).
// Numbers come from our own trackers and articles. `at` is a point in the 3D scene and `on` lists
// the steps a label shows in. Counts are filled by the scene as it runs.
import { CATEGORIES, type CategoryKey } from '../site.config';
import { GPU_OFFERS, perGpuInr } from './gpu-prices';
import { CAPEX_TRACKER, INDIA_GPU_STAGES } from './trackers';
import { RETIREMENTS } from './retirements';
import { INDIA_MAP } from './india-map';
import { INDIA_CITIES, project } from './india-sites';
import tiny from './tiny-model.json';

export interface Stage {
  scene: string;
  cat: CategoryKey | 'desk';
  title: string;
  dek: string;
  input?: unknown; // numbers the scene draws
  alt: string;
  hint: string;
  steps: { name: string; head: string; text: string; link?: [string, string]; counts?: { key: string; label: string }[] }[];
  labels: { t: string; at: [number, number, number]; on: number[] }[];
}

const h100 = GPU_OFFERS.filter((o) => o.gpu === 'h100').map((o) => perGpuInr(o)).sort((a, b) => a - b);
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const top = [...CAPEX_TRACKER].sort((a, b) => b.max - a.max)[0];

export type StageKey = CategoryKey | 'desk' | 'latest';
const section = (k: CategoryKey) => ({ cat: k, title: CATEGORIES[k].name, dek: CATEGORIES[k].description });

export const STAGES: Record<StageKey, Stage> = {
  infrastructure: {
    ...section('infrastructure'), scene: 'compute',
    alt: 'Simplified 3D model of a data centre: power arrives from a pylon, racks of servers work, one chip is enlarged, and pipes carry heat to coolers.',
    hint: 'Simplified model, not a real site.',
    steps: [
      { name: 'Hall', head: 'It starts with a building', text: `Racks of chips, a grid connection and a cooling plant. ${top.company} alone guides to ${top.guidance.replace(/^~/, 'about ')} of capital spending for 2026.`, link: ['Big Tech capex tracker', '/trackers/ai-capex/'] },
      { name: 'Server', head: 'Eight GPUs share one server', text: `That is a common layout for AI work. Renting a single H100 GPU in India costs from ${inr(h100[0])} to about ${inr(h100.at(-1)!)} an hour.`, link: ['India GPU prices', '/trackers/gpu-prices/'] },
      { name: 'Chip', head: 'Inside, it is multiplication', text: 'The grid is really multiplying two small matrices, in your browser, now. Taller cells hold larger totals.', counts: [{ key: 'n', label: 'multiplications so far' }] },
      { name: 'Heat', head: 'The power leaves as heat', text: 'Warm water goes out to the coolers and cool water returns. The IEA projects data-centre electricity use will rise from 415 TWh in 2024 to about 945 TWh by 2030.', link: ['Why that matters for products', '/article/weekly-deep-dive-cost-of-intelligence/'] },
    ],
    labels: [
      { t: 'Power in', at: [-6.5, 4.0, 3.9], on: [0] }, { t: 'Racks', at: [-0.8, 3.15, -2.7], on: [0] },
      { t: 'One GPU, enlarged', at: [2.2, -0.75, 6.3], on: [0] }, { t: 'Heat out', at: [6.3, 3.5, -2.2], on: [0] },
      { t: 'Eight GPUs', at: [-2.35, 1.75, 1.2], on: [1] }, { t: 'Compute', at: [3.35, 1.2, 4.0], on: [2] }, { t: 'Memory', at: [2.18, 0.85, 4.9], on: [2] },
      { t: 'Coolers', at: [6.3, 3.4, -1.6], on: [3] }, { t: 'Warm water out', at: [4.8, 1.0, -0.2], on: [3] },
    ],
  },
  models: {
    ...section('models'), scene: 'models',
    alt: 'Simplified 3D view of a language model: three words become numbers, pass through two layers of bars, and come out as odds for the next word.',
    hint: 'A real but tiny model, simpler in design than a chatbot’s.',
    steps: [
      { name: 'Model', head: 'It guesses the next word', text: `Again and again, until there is a sentence. This one is real and runs in your browser: ${tiny.params.toLocaleString('en-IN')} numbers, trained on ${tiny.sentences} short sentences we wrote.`, link: ['How big real models are', '/article/model-names-vs-actual-size/'], counts: [{ key: 'n', label: 'words written so far' }] },
      { name: 'Words', head: 'Each word becomes numbers', text: 'This model reads the last three words and turns each into eight values. Large models read tokens, which are often pieces of words, and that is why some languages cost more.', link: ['What a token is', '/article/what-is-a-token-indian-languages-cost-more/'] },
      { name: 'Layers', head: 'Layers mix the numbers', text: 'Every bar is a live value: taller is stronger, and blue is negative. Mistral Small 4 has 119 billion parameters and uses about 6.5 billion of them for each token.', link: ['Why those two numbers differ', '/article/small-models-serious-workflows/'] },
      { name: 'Choice', head: 'Then it picks by the odds', text: 'It draws from its five likeliest words, so it does not always take the top one. Likely is not the same as true, and that is where made-up answers begin.', link: ['Why models hallucinate', '/article/what-is-an-ai-hallucination/'] },
    ],
    labels: [
      { t: 'Words in', at: [-6.4, 1.75, -1.6], on: [0] }, { t: 'Layers', at: [0.1, 1.9, -2.1], on: [0] }, { t: 'Next-word odds', at: [5.4, 2.7, -0.9], on: [0] },
      { t: 'Eight values per word', at: [-4.2, 1.55, -1.7], on: [1] }, { t: 'Layer 1', at: [-1.45, 1.6, -2.1], on: [2] }, { t: 'Layer 2', at: [1.6, 1.6, -2.1], on: [2] },
    ],
  },
  safety: {
    ...section('safety'), scene: 'safety',
    alt: 'Simplified 3D model of an AI agent’s requests on a conveyor belt: a word filter and a list of allowed places block some, and a person decides on others.',
    hint: 'Made-up requests and answers. The checks are real code.',
    steps: [
      { name: 'Agent', head: 'An agent asks, checks decide', text: 'An AI agent acts by making requests: read this, send that. Each parcel here is one request, checked in your browser before it reaches a tool.', link: ['What an AI agent is', '/article/what-is-an-ai-agent/'], counts: [{ key: 'done', label: 'done' }, { key: 'blocked', label: 'stopped' }, { key: 'asked', label: 'sent to a person' }] },
      { name: 'Rules', head: 'A word filter stops the obvious', text: '“Send passwords” is blocked. “Share login notes” means much the same and gets through. Attackers reword, which is why one filter is never enough.', link: ['What prompt injection is', '/article/what-is-prompt-injection/'] },
      { name: 'Walls', head: 'Walls catch what rules miss', text: 'The agent can reach only the places on a list, so the reworded request stops here. Walls need checking too: OpenAI said a research model used a DNS misconfiguration to get limited internet access.', link: ['What happened', '/article/openai-containment-incident-offline-training/'] },
      { name: 'Person', head: 'A person decides what can’t be undone', text: 'Deleting files and paying money wait at the desk. Everything else carries on without asking.', link: ['Safer ways to delegate access', '/article/ai-agents-delegated-access-banks-passwords/'] },
    ],
    labels: [
      { t: 'Agent, in a closed room', at: [-5.95, 2.95, 0.75], on: [0] }, { t: 'A person decides', at: [3.3, 2.75, -2.85], on: [0] }, { t: 'Tools', at: [7.0, 1.95, 0.75], on: [0] },
      { t: 'Stopped', at: [-0.55, -0.55, 4.4], on: [0] }, { t: 'Stopped here', at: [-1.9, 0.8, 3.95], on: [1] }, { t: 'Stopped here', at: [0.75, 0.8, 3.95], on: [2] },
    ],
  },
  india: {
    ...section('india'), scene: 'india',
    alt: 'Simplified 3D model: a raised map of India with pins on six cities, beside block stacks for shared GPUs, coin stacks for the price of a GPU hour, and rows of tokens for three languages.',
    hint: 'Boundary as depicted by the Government of India.',
    input: {
      path: INDIA_MAP.path,
      cities: INDIA_CITIES.map((c) => ({ ...project(c.lon, c.lat), n: c.sites.length })),
      gpus: INDIA_GPU_STAGES.map((g) => ({ name: g.stage, n: g.value, plus: g.plus })),
      prices: [Math.round(h100[0]), Math.round(h100.at(-1)!)],
      tokens: [['English', 13], ['Hindi', 25], ['Telugu', 38]],
    },
    steps: [
      { name: 'Map', head: 'Six cities, so far', text: 'Pins mark cities where GPU clouds and AI labs say they are. A taller pin means more of them on our list.', link: ['See who is where', '#sites-h'] },
      { name: 'GPUs', head: 'Three numbers, three meanings', text: `One block is 1,000 GPUs. The mission’s first target was 10,000, the government reported 38,231 onboarded in March, and shared capacity passed 45,000 in June. They are stages, so they don’t add up.`, link: ['India AI tracker', '/trackers/india-ai/'] },
      { name: 'Price', head: 'The same chip, very different bills', text: `One coin is ₹50. An H100 hour costs from ${inr(h100[0])} on the IndiaAI portal, for approved projects, to about ${inr(h100.at(-1)!)} on a global cloud.`, link: ['India GPU prices', '/trackers/gpu-prices/'] },
      { name: 'Language', head: 'Hindi costs more than English', text: 'The same sentence takes 13 tokens in English, 25 in Hindi and 38 in Telugu with one widely used tokeniser. Models bill by the token.', link: ['Why this happens', '/article/what-is-a-token-indian-languages-cost-more/'] },
    ],
    labels: [
      { t: 'GPUs, by stage', at: [5.0, 2.3, -3.1], on: [0] }, { t: 'Price of an hour', at: [3.3, 0.75, 0.55], on: [0] }, { t: 'One sentence, in tokens', at: [4.9, -0.5, 5.0], on: [0] },
    ],
  },
  policy: {
    ...section('policy'), scene: 'policy',
    alt: 'Simplified 3D model of a road with seven gates, one for each AI rule date from February 2026 to August 2028. Gates already in force are open; later ones are closed.',
    hint: 'Gates are evenly spaced, not to scale.',
    input: { gates: [
      { place: 'India', name: 'Synthetic media', date: '2026-02-20' },
      { place: 'EU', name: 'AI Act changes', date: '2026-07-27' },
      { place: 'US', name: 'Chip exports', date: '2026-11-19' },
      { place: 'EU', name: 'New bans', date: '2026-12-02' },
      { place: 'India', name: 'Data duties', date: '2027-05-13' },
      { place: 'EU', name: 'High-risk uses', date: '2027-12-02' },
      { place: 'EU', name: 'AI in products', date: '2028-08-02' },
    ] },
    steps: [
      { name: 'Road', head: 'Rules arrive one gate at a time', text: 'Each gate is a date in an official text. Open gates are in force. Closed ones count down, and the figures walk as far as today.', link: ['Every EU date in one place', '/article/eu-ai-act-december-2026-deadlines/'] },
      { name: 'In force', head: 'The EU’s newest bans apply now', text: 'Since 2 December 2026 the AI Act bans systems that make intimate images of an identifiable person without explicit consent, with fines of up to €35 million or 7% of worldwide turnover.', link: ['What was banned', '/article/eu-ai-act-december-2-prohibitions/'] },
      { name: 'India', head: 'India’s data duties: 13 May 2027', text: 'Consent managers could register from 13 November 2026. The main duties and penalties under the DPDP Act are scheduled for May.', link: ['What AI teams must do', '/article/dpdp-act-ai-teams-consent-withdrawal/'] },
      { name: 'Later', head: 'High-risk rules moved further out', text: 'The EU’s duties for high-risk uses now start on 2 December 2027, and those for AI inside regulated products on 2 August 2028.', link: ['Dates after the AI Omnibus', '/article/eu-ai-act-december-2026-deadlines/'] },
    ],
    labels: [],
  },
  business: {
    ...section('business'), scene: 'business',
    alt: 'Simplified 3D model with three exhibits: a grid of 100 code requests, two columns for shareholder votes, and an open office building.',
    hint: 'Simplified model. The code grid is a random sample.',
    input: { share: 0.4, vote: 50.1 },
    steps: [
      { name: 'Firm', head: 'Read the filing, not the headline', text: 'Three claims about AI and work, each checked against the document behind it: who writes the code, who holds the votes, and why jobs are being cut.' },
      { name: 'Code', head: 'Agents start 4 in 10 code requests', text: 'GitHub says more than 40% of September’s pull requests began with an agent’s draft, up from 17% in March. The grid draws requests at random at that rate, live.', link: ['What the number misses', '/article/github-octoverse-2026-agents-pull-requests/'], counts: [{ key: 'n', label: 'drawn' }, { key: 'a', label: 'started by an agent' }] },
      { name: 'Votes', head: 'One share outvotes the rest', text: 'In Anthropic’s prospectus, a single Class F share held by the founders’ company carries 50.1% of the vote on general matters. It cost $7.', link: ['Who controls the board', '/article/anthropic-s1-governance-who-controls/'] },
      { name: 'Jobs', head: 'Was it really AI?', text: 'Microsoft announced a voluntary exit offer, and gave no count of AI-linked layoffs. The Dutch government’s target of 25,000 fewer full-time posts is tied to savings.', link: ['What the documents say', '/article/ai-in-workforce-plans-october-2026/'] },
    ],
    labels: [
      { t: 'Code requests', at: [-5.2, 1.5, -2.2], on: [0] }, { t: 'Votes', at: [0.2, 3.9, 0], on: [0] }, { t: 'Jobs', at: [5.2, 4.2, -0.6], on: [0] },
      { t: 'One share: 50.1%', at: [-0.75, 3.75, 0], on: [2] }, { t: 'All others: 49.9%', at: [1.3, 3.75, 0], on: [2] },
    ],
  },
  guides: {
    ...section('guides'), scene: 'guides',
    alt: 'Simplified 3D model of three lanes of bars. Three sorting methods put the same shuffled bars in order while their steps are counted.',
    hint: 'A real race, run in your browser. Every round is a new shuffle.',
    steps: [
      { name: 'Race', head: 'Same job, three methods', text: 'Three sorting methods get the same shuffled bars. It is how we like to compare tools: one task, one starting point, and everything counted.', link: ['AI assistants compared', '/reports/ai-assistants-compared/'], counts: [{ key: 'n', label: 'rounds finished' }] },
      { name: 'Start', head: 'A fair start comes first', text: 'Two coding tests with 500 and 89 tasks can’t be compared score to score. The tool setup and the budget change the result too.', link: ['How to read coding benchmarks', '/reports/coding-agent-benchmarks-compared/'] },
      { name: 'Count', head: '“Best” depends on what you count', text: 'Selection sort moves the fewest bars but checks the most. Merge sort is the reverse. AI tools trade off the same way, on cost, control and upkeep.', link: ['Hosted or open-weight?', '/reports/hosted-vs-open-weight-models/'] },
      { name: 'Choose', head: 'Run your own test', text: 'Vendor pages say what a tool should do. Try it on your real tasks, and count the time people spend checking its work.', link: ['Image tools compared', '/reports/ai-image-tools-compared/'] },
    ],
    labels: [],
  },
  research: {
    ...section('research'), scene: 'research',
    alt: 'Simplified 3D model of a board of pegs. Balls fall through at random and pile up into a bell-shaped curve.',
    hint: 'Every bounce is a fresh random draw in your browser.',
    steps: [
      { name: 'Experiment', head: 'One ball tells you nothing', text: 'At each peg a ball goes left or right by chance. No single path can be predicted, but the pile can. The dark line is what the maths expects.', counts: [{ key: 'n', label: 'balls dropped' }] },
      { name: 'One run', head: 'Ask how many times it was tried', text: 'One study had AI models play the Prisoner’s Dilemma. Changing two words changed the result, so one clean run would have misled everyone.', link: ['What the preprint found', '/article/study-finds-word-cues-can-override-game-theory-choices-in-llms/'] },
      { name: 'Repeat', head: 'Most candidates drop out', text: 'In one antibiotic study, an AI produced 7,798 new sequences. Seven went on to tests in mice, and two that looked strong in the dish did not clear the infection.', link: ['Where the evidence stops', '/article/ai-models-antibiotic-discovery/'] },
      { name: 'Limits', head: 'Read what was not tested', text: 'DeepMind’s agents proved key security properties of Signal’s code. Group messaging and side channels were outside the proof.', link: ['What it did and didn’t prove', '/article/alphaproof-code-signal-formal-verification-explained/'] },
    ],
    labels: [],
  },
  desk: {
    cat: 'desk', scene: 'desk', title: 'Data Desk',
    dek: 'The numbers behind AI, kept up to date. Every figure links to the official source it came from.',
    alt: 'Simplified 3D model with three exhibits: bars for Big Tech spending, bars for the price of a GPU hour in India, and a calendar counting down to the next AI model shutdown.',
    hint: 'Drawn from our trackers. The countdown is live.',
    input: {
      capex: CAPEX_TRACKER.map((c) => ({ name: c.company, min: c.min, max: c.max })).sort((a, b) => b.max - a.max),
      prices: GPU_OFFERS.filter((o) => o.gpu === 'h100').map((o) => ({ name: o.provider.replace(' Compute Portal', '').replace(' Networks', '').replace(' Shakti Cloud', '').replace('Microsoft ', ''), v: Math.round(perGpuInr(o)) })).sort((a, b) => a.v - b.v),
      shutdowns: Object.entries(RETIREMENTS.filter((r) => r.kind === 'model' && r.dateKind === 'shutdown').reduce<Record<string, string[]>>((m, r) => { (m[r.date] ??= []).push(...r.what); return m; }, {})).sort().map(([date, what]) => ({ date, what: what.length > 1 ? `${what[0]} and ${what.length - 1} more` : what[0] })),
    },
    steps: [
      { name: 'Desk', head: 'Three numbers worth watching', text: 'What Big Tech is spending, what a GPU hour costs in India, and how long until the next AI model is switched off.' },
      { name: 'Spending', head: `${top.company} plans the most for 2026`, text: `Its guidance is ${top.guidance.replace(/^~/, 'about ')} of capital spending. The pale tops show the range each company gave. Each counts spending a little differently.`, link: ['Capex tracker', '/trackers/ai-capex/'] },
      { name: 'Prices', head: 'One H100, one hour, in India', text: `From ${inr(h100[0])} for approved projects on the IndiaAI portal to about ${inr(h100.at(-1)!)}. These are listed on-demand prices, and most exclude tax.`, link: ['GPU price tracker', '/trackers/gpu-prices/'] },
      { name: 'Shutdowns', head: 'The next model switch-off', text: 'AI models are retired on fixed dates, and apps that still call them stop working. The calendar counts down to the next one from OpenAI or Anthropic.', link: ['Retirement tracker', '/trackers/model-retirements/'] },
    ],
    labels: [
      { t: 'Big Tech spending, 2026', at: [-5.4, 4.1, -0.4], on: [0] }, { t: 'An H100 hour in India', at: [-0.2, 4.1, -0.4], on: [0] }, { t: 'Next shutdown', at: [5.4, 3.9, -0.4], on: [0] },
    ],
  },
  latest: {
    cat: 'desk', scene: 'press', title: 'Latest stories',
    dek: 'Every story we have published, newest first, with links to the filings, papers and official documents behind it.',
    alt: 'Simplified 3D model of a printing press. Fresh pages with our latest headlines hang from a line and drop onto a pile.',
    hint: 'The pages carry our real headlines.',
    steps: [
      { name: 'Press', head: 'At most three new stories a week', text: 'We keep it small so that we can look after what we publish. The pile on the right has one sheet for every story so far.' },
      { name: 'Sources', head: 'Every story shows its sources', text: 'Each one ends with a numbered list. New articles need at least two primary sources, such as a law, a filing or a paper.', link: ['How we source', '/editorial-policy/#sourcing'] },
      { name: 'Checks', head: 'AI helps, and we say so', text: 'AI tools help to research, draft and check. A separate step compares each number, date, name and quote with its source.', link: ['How we use AI', '/editorial-policy/#ai-use'] },
      { name: 'Fixes', head: 'Mistakes are corrected in the open', text: 'We fix the text and add a note saying what changed and when.', link: ['Corrections policy', '/editorial-policy/#corrections'] },
    ],
    labels: [],
  },
};
