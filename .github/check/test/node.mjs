import assert from 'node:assert';
import { NexmailClient, NexmailError } from '../sdks/node/dist/index.js';
const run = 'node', base = process.env.MOCK; const nx = new NexmailClient({ apiKey: 'nxm_test', baseUrl: base, headers: { 'X-Run': run } });
const ids = new Set(); let n = 0; for await (const b of await nx.brands.list({ limit: 50 })) { ids.add(b.id); n++; }
assert.deepEqual([n, ids.size], [120, 120]);
let m = 0; for await (const _ of await nx.brands.list()) m++; assert.equal(m, 120);
const msg = { to: { email: 'a@example.com' }, email: { subject: 'Hi', text: 'Hello' } };
const r = await nx.messages.send({ clientId: 'ok', idempotencyKey: 'k1', ...msg });
assert.equal(r.data.id, 's1');
await assert.rejects(nx.messages.send({ clientId: 'down', ...msg }), e => e instanceof NexmailError && e.statusCode === 503);
assert.equal((await nx.brands.get({ clientId: 'flaky' })).data.id, 'b0');
await assert.rejects(nx.brands.get({ clientId: 'none' }), e => e.statusCode === 404);
const log = await (await fetch(`${base}/_log?run=${run}`)).json(); const at = p => log.filter(l => l.path.endsWith(p));
assert.equal(at('/down/messages').length, 1); assert.equal(at('/flaky').length, 2); assert.equal(at('/ok/messages').at(-1).key, 'k1');
assert.deepEqual(JSON.parse(at('/ok/messages').at(-1).body), msg);
await assert.rejects(nx.users.get({ clientId: 'ok', userId: 'a/b ?c' }));
assert.equal((await (await fetch(`${base}/_log?run=${run}`)).json()).at(-1).path.split('/ok')[1], '/users/a%2Fb%20%3Fc');
const { verifyWebhook } = await import('../sdks/node/dist/webhook.js'); const w = await (await fetch(`${base}/_webhook`)).json();
assert.equal(verifyWebhook(w.body, w.good, 'whsec_test').data.to, 'Zoë ☕'); assert.equal(verifyWebhook(Buffer.from(w.body), w.good, 'whsec_test').id, 'e1');
for (const [b, s, k] of [[w.body + ' ', w.good, 'whsec_test'], [w.body, w.old, 'whsec_test'], [w.body, w.good, 'whsec_no'], [w.body, undefined, 'whsec_test'], [w.body, w.good, '']]) assert.throws(() => verifyWebhook(b, s, k), { name: 'WebhookSignatureError' });
await assert.rejects(new NexmailClient({ apiKey: 'nxm_invalid' }).brands.list(), e => e.statusCode === 401); // the real API
console.log('node ok');
