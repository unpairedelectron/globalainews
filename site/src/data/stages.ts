// Text and labels for the 3D section headers (src/components/SceneStage.astro).
// Numbers come from our own trackers and articles. `at` is a point in the 3D scene and `on` lists
// the steps a label shows in. Counts are filled by the scene as it runs.
import type { CategoryKey } from '../site.config';
import { GPU_OFFERS, perGpuInr } from './gpu-prices';
import { CAPEX_TRACKER } from './trackers';
import tiny from './tiny-model.json';

export interface Stage {
  scene: 'compute' | 'models' | 'safety';
  alt: string;
  hint: string;
  steps: { name: string; head: string; text: string; link?: [string, string]; counts?: { key: string; label: string }[] }[];
  labels: { t: string; at: [number, number, number]; on: number[] }[];
}

const h100 = GPU_OFFERS.filter((o) => o.gpu === 'h100').map((o) => perGpuInr(o)).sort((a, b) => a - b);
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const top = [...CAPEX_TRACKER].sort((a, b) => b.max - a.max)[0];

export const STAGES: Partial<Record<CategoryKey, Stage>> = {
  infrastructure: {
    scene: 'compute',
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
    scene: 'models',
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
    scene: 'safety',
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
};
