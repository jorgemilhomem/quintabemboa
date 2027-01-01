// Falha enquanto o site gerado tiver [MARCADORES] ou asteriscos "a confirmar".
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = process.argv.includes('--provisional') ? 'public-provisional' : 'public';
const out = fileURLToPath(new URL(`../${dir}/`, import.meta.url));
const files = (await readdir(out, { recursive: true })).filter((f) => f.endsWith('.html'));
if (!files.length) {
  console.error(`${dir}/ está vazio: correr o build primeiro.`);
  process.exit(1);
}

let problems = 0;
for (const file of files.sort()) {
  const html = await readFile(join(out, file), 'utf8');
  // Os textos do formulário vão num bloco JSON: contam; atributos e marcação não.
  const text = html.replace(/<(?!\/?script)[^>]*>/g, ' ').replace(/<\/?script[^>]*>/g, ' ');
  const markers = [...new Set(text.match(/\[\s?[A-ZÀ-Ü0-9][A-ZÀ-Ü0-9 .,:/-]*\]/g) ?? [])];
  const stars = (text.match(/\*/g) ?? []).length;
  // Experiências de terceiros sem operador identificado (bloqueio 9 da skill legal).
  const operator = /operador(es)? externos?|outside operators?/i.test(text) && !/RNAAT\s*(n|no)\.?º?\s*\d/i.test(text);
  if (operator) {
    problems++;
    console.error(`${relative('.', join(out, file))}: experiências sem operador e n.º RNAAT identificados`);
  }
  if (markers.length || stars) {
    problems++;
    console.error(`${relative('.', join(out, file))}: ${stars} asterisco(s)${markers.length ? `; marcadores: ${markers.join(' ')}` : ''}`);
  }
}
if (problems) {
  console.error(`\nNão publicar: ${problems} página(s) por fechar.`);
  process.exit(1);
}
console.log('Sem marcadores nem asteriscos.');
