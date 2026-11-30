// Build-time token counts for the same UDHR passage in English and Indian
// languages, using OpenAI's published open-source tokenizers (tiktoken).
import { Tiktoken } from 'js-tiktoken/lite';
import o200k from 'js-tiktoken/ranks/o200k_base';
import cl100k from 'js-tiktoken/ranks/cl100k_base';
import { UDHR_SAMPLES } from '../data/udhr-samples';

const enc = { o200k: new Tiktoken(o200k), cl100k: new Tiktoken(cl100k) };
const eng = UDHR_SAMPLES.find((s) => s.code === 'eng')!;
const base = { o200k: enc.o200k.encode(eng.text).length, cl100k: enc.cl100k.encode(eng.text).length };

export const TOKEN_GAP = UDHR_SAMPLES.map((s) => {
  const o = enc.o200k.encode(s.text).length, c = enc.cl100k.encode(s.text).length;
  return { code: s.code, name: s.name, chars: [...s.text].length, o200k: o, cl100k: c, ratio: o / base.o200k, ratioOld: c / base.cl100k };
}).sort((a, b) => a.ratio - b.ratio);
