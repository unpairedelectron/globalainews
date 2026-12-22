"""Trains the tiny next-word model that runs in the 3D header of the AI Models page.
It reads three words and scores the next one. The sentences are our own and deliberately plain:
the page must never generate something that reads like news. Needs numpy.
Run: python3 scripts/train-tiny-model.py  ->  src/data/tiny-model.json"""
import itertools, json, pathlib
import numpy as np

ACTS = {
    'cat': (['small', 'sleepy', 'old'], ['sleeps on the sofa', 'sits on the mat', 'waits by the door', 'sleeps in the sun']),
    'dog': (['small', 'happy', 'old'], ['runs in the park', 'sleeps on the mat', 'waits by the door', 'runs on the beach']),
    'bird': (['small', 'happy', 'red'], ['sings in the tree', 'sits on the roof', 'sings in the morning']),
    'fish': (['small', 'red', 'old'], ['swims in the river', 'swims in the sea']),
    'boat': (['small', 'red', 'old'], ['waits by the river', 'sails on the sea', 'sails in the morning']),
    'train': (['red', 'old', 'late'], ['waits in the station', 'runs in the morning', 'runs by the river']),
    'child': (['small', 'happy', 'sleepy'], ['sings in the park', 'swims in the sea', 'sits by the river', 'runs on the beach']),
}
sents = [f'the {a} {n} {act} .'.split() for n, (adjs, acts) in ACTS.items() for a, act in itertools.product(adjs, acts)]
vocab = ['.'] + sorted({w for s in sents for w in s} - {'.'})
ix = {w: i for i, w in enumerate(vocab)}
X, Y = [], []
for s in sents:
    ctx = ['.'] * 3
    for w in s:
        X.append([ix[c] for c in ctx]); Y.append(ix[w]); ctx = ctx[1:] + [w]
X, Y = np.array(X), np.array(Y)
V, D, H = len(vocab), 8, 24
rng = np.random.default_rng(7)
P = {'E': rng.normal(0, .5, (V, D)), 'W1': rng.normal(0, .2, (3 * D, H)), 'b1': np.zeros(H),
     'W2': rng.normal(0, .2, (H, H)), 'b2': np.zeros(H), 'W3': rng.normal(0, .2, (H, V)), 'b3': np.zeros(V)}
M = {k: np.zeros_like(v) for k, v in P.items()}; S = {k: np.zeros_like(v) for k, v in P.items()}

def forward(p, x):
    e = p['E'][x].reshape(len(x), -1); h1 = np.tanh(e @ p['W1'] + p['b1']); h2 = np.tanh(h1 @ p['W2'] + p['b2'])
    z = h2 @ p['W3'] + p['b3']; z -= z.max(1, keepdims=True); q = np.exp(z); return e, h1, h2, q / q.sum(1, keepdims=True)

n = len(X)
for t in range(1, 3001):
    e, h1, h2, q = forward(P, X)
    d3 = q.copy(); d3[np.arange(n), Y] -= 1; d3 /= n
    d2 = (d3 @ P['W3'].T) * (1 - h2 ** 2); d1 = (d2 @ P['W2'].T) * (1 - h1 ** 2)
    G = {'W3': h2.T @ d3, 'b3': d3.sum(0), 'W2': h1.T @ d2, 'b2': d2.sum(0), 'W1': e.T @ d1, 'b1': d1.sum(0), 'E': np.zeros_like(P['E'])}
    np.add.at(G['E'], X, (d1 @ P['W1'].T).reshape(n, 3, D))
    for k in P:
        g = G[k] + 1e-4 * P[k]; M[k] = .9 * M[k] + .1 * g; S[k] = .999 * S[k] + .001 * g * g
        P[k] -= .01 * (M[k] / (1 - .9 ** t)) / (np.sqrt(S[k] / (1 - .999 ** t)) + 1e-8)
R = {k: np.round(v, 2) for k, v in P.items()}
q = forward(R, X)[3]
params = sum(v.size for v in P.values())
out = {'vocab': vocab, 'params': params, 'sentences': len(sents), **{k: v.tolist() for k, v in R.items()}}
path = pathlib.Path(__file__).parent.parent / 'src/data/tiny-model.json'
path.write_text(json.dumps(out, separators=(',', ':')))
print(f'{len(sents)} sentences, {V} words, {params} parameters, loss {-np.log(q[np.arange(n), Y]).mean():.3f}, {path.stat().st_size // 1024} KB')
for _ in range(6):
    c = [0, 0, 0]; o = []
    while len(o) < 12:
        w = rng.choice(V, p=forward(R, np.array([c]))[3][0]); c = c[1:] + [w]
        if w == 0: break
        o.append(vocab[w])
    print('  ', ' '.join(o))
