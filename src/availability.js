// Junta os calendários das plataformas (secret ICAL_URLS). Os URLs são segredos:
// nunca saem na resposta nem nos registos.
import { MAX_MONTHS_AHEAD } from './shared/rules.js';
import { addDays, addMonths, lisbonDate } from './dates.js';
import { mergeRanges, parseIcal } from './ical.js';
import { readLimited } from './stream.js';

const TTL_MS = 15 * 60_000;
const PARTIAL_TTL_MS = 60_000;
const FETCH_TIMEOUT_MS = 8_000;
const MAX_FEED_BYTES = 2_000_000;
const MAX_FEEDS = 10;

let memory = null; // { key, expires, value }
const lastGood = new Map(); // url -> intervalos da última leitura boa

export function resetAvailabilityCache() {
  memory = null;
  lastGood.clear();
}

async function fetchFeed(url) {
  if (new URL(url).protocol !== 'https:') throw new Error('not_https');
  const res = await fetch(url, {
    headers: { accept: 'text/calendar', 'user-agent': 'QuintaBemBoa-calendar/1.0' },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    await res.body?.cancel();
    throw new Error('http_error');
  }
  const text = await readLimited(res, MAX_FEED_BYTES);
  if (text === null) throw new Error('too_large');
  return parseIcal(text);
}

async function cacheRequest(key) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  // Chave interna da Cache API; nunca é pedida pela rede.
  return new Request(`https://quintabemboa.com/__cache/availability/${hex}`);
}

async function load(urls) {
  let complete = true;
  const results = await Promise.all(
    urls.map(async (url, index) => {
      try {
        const { ranges, partial } = await fetchFeed(url);
        if (partial) complete = false;
        lastGood.set(url, ranges);
        return ranges;
      } catch (err) {
        complete = false;
        console.warn(JSON.stringify({ event: 'ical_failed', feed: index + 1, name: err?.name }));
        // Mais vale uma data ocupada desatualizada do que mostrá-la livre.
        return lastGood.get(url) ?? [];
      }
    }),
  );
  return { complete, ranges: results.flat() };
}

export async function getAvailability(env, ctx, now = Date.now()) {
  const urls = [...new Set(String(env.ICAL_URLS ?? '').split(/[\s,]+/).filter(Boolean))];
  if (!urls.length) return { configured: false, complete: false, booked: [] };

  const key = urls.join(' ');
  if (memory?.key === key && memory.expires > now) return memory.value;

  const edge = globalThis.caches?.default;
  const edgeKey = edge && (await cacheRequest(key));
  const hit = edge && (await edge.match(edgeKey).catch(() => null));
  if (hit) {
    const { expires, value } = await hit.json();
    if (expires > now) {
      memory = { key, expires, value };
      return value;
    }
  }

  const { complete, ranges } = await load(urls.slice(0, MAX_FEEDS));
  const today = lisbonDate(now);
  const horizon = addDays(addMonths(today, MAX_MONTHS_AHEAD), 1);
  const booked = mergeRanges(
    ranges
      .filter((r) => r.end > today && r.start < horizon)
      .map((r) => ({
        start: r.start < today ? today : r.start,
        end: r.end > horizon ? horizon : r.end,
      })),
  );
  const value = { configured: true, complete: complete && urls.length <= MAX_FEEDS, booked };
  const ttl = value.complete ? TTL_MS : PARTIAL_TTL_MS;
  const expires = now + ttl;
  memory = { key, expires, value };
  if (edge) {
    const put = edge
      .put(
        edgeKey,
        new Response(JSON.stringify({ expires, value }), {
          headers: { 'cache-control': `max-age=${ttl / 1000}` },
        }),
      )
      .catch(() => {});
    ctx?.waitUntil?.(put);
  }
  return value;
}
