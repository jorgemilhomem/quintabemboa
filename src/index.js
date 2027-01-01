// Worker de entrada. Serve os ficheiros estáticos de public/ via assets.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
