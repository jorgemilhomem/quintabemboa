/** Lê um corpo (Request ou Response) até maxBytes; devolve null se for maior. */
export async function readLimited(message, maxBytes) {
  if (Number(message.headers.get('content-length')) > maxBytes) {
    await message.body?.cancel();
    return null;
  }
  if (!message.body) return '';
  const reader = message.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}
