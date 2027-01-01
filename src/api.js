import { json } from './http.js';
import { getAvailability } from './availability.js';
import { handleRequest } from './request.js';

const ROUTES = {
  '/api/availability': {
    method: 'GET',
    async handler(request, env, ctx) {
      const result = await getAvailability(env, ctx);
      // Resultado parcial: o browser não o guarda.
      const cache = result.configured && result.complete ? 'public, max-age=300' : 'no-store';
      return json(200, result, { 'cache-control': cache });
    },
  },
  '/api/request': { method: 'POST', handler: handleRequest },
};

export async function handleApi(request, env, ctx) {
  const { pathname } = new URL(request.url);
  const route = Object.hasOwn(ROUTES, pathname) ? ROUTES[pathname] : null;
  if (!route) return json(404, { ok: false, error: 'not_found' });
  if (request.method !== route.method) {
    return json(405, { ok: false, error: 'method_not_allowed' }, { allow: route.method });
  }
  try {
    return await route.handler(request, env, ctx);
  } catch (err) {
    // Só o tipo de erro: as mensagens podem conter dados pessoais ou URLs secretos.
    console.error(JSON.stringify({ event: 'api_error', path: pathname, name: err?.name }));
    return json(503, { ok: false, error: 'send_failed' });
  }
}
