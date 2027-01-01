// Toda a média do site é declarada aqui. Para acrescentar fotografias, copiar o original
// para assets/img/ e juntar uma entrada. Os textos (alt, legendas) ficam em site/content/<língua>.js,
// identificados pela chave `id`.

export const hero = {
  image: 'DSC00749', // poster e LCP quando não há vídeo
  // Primeiro fotograma de cada vídeo (assets/video/), para a passagem ser invisível.
  // Regenerar se o vídeo mudar: ffmpeg -i hero-1080.mp4 -frames:v 1 -q:v 2 poster-1080.jpg
  poster: { wide: 'video/poster-1080', narrow: 'video/poster-720' },
  // Quando usar o vídeo e o poster verticais.
  narrowMedia: '(max-aspect-ratio: 4/5)',
  // Vídeos opcionais: o build só usa os que existirem em assets/video/.
  video: {
    wide: ['hero-1080.webm', 'hero-1080.mp4'],
    narrow: ['hero-720.webm', 'hero-720.mp4'],
  },
};

/** "Um dia na quinta": por esta ordem. */
export const day = [
  { id: 'orchard', image: 'DSC00730' },
  { id: 'porch', image: 'DSC00813' },
  { id: 'pool', image: 'DSC00817' },
  { id: 'stars', image: 'DSC01613', quality: 80 },
  { id: 'moon', image: 'DSC01737', quality: 80 },
];

export const homeSplit = { id: 'porch', image: 'DSC00813' };
export const homeCards = [
  { id: 'house', image: 'DSC00802' },
  { id: 'outdoor', image: 'DSC00750' },
];
export const homeGallery = [
  { id: 'shade', image: 'DSC00758' },
  { id: 'orchards', image: 'DSC00730' },
  { id: 'apples', image: 'DSC00723' },
];

export const stayHero = { id: 'poolHills', image: 'DSC00749' };
export const rooms = ['quarto-1', 'quarto-2', 'quarto-3', 'quarto-4', 'quarto-5'];
export const bathrooms = ['casa-banho-1', 'casa-banho-2', 'casa-banho-3', 'casa-banho-4', 'casa-banho-5', 'casa-banho-6'];
export const stayOutdoor = [
  { id: 'poolLoungers', image: 'DSC00756' },
  { id: 'poolEvening', image: 'DSC00817' },
];

export const shareImage = 'DSC00749';

/** Página de inverno: sem piscina. `crop` (frações da largura) tira-a do próprio ficheiro. */
export const winter = {
  hero: { id: 'porch', image: 'DSC00813' },
  fire: { id: 'fire', image: 'DSC00752', crop: { left: 0, width: 0.55 } },
  rooms: ['quarto-2', 'quarto-4', 'quarto-5'],
  night: [
    { id: 'dusk', image: 'DSC01100' },
    { id: 'stars', image: 'DSC01613', quality: 80 },
    { id: 'moon', image: 'DSC01737', quality: 80 },
  ],
};

/** Site provisório ("em breve"). */
export const soonGallery = ['DSC00749', 'DSC00802', 'DSC00730', 'quarto-2', 'DSC00817', 'DSC00750'];

/** Fotografias dos dados estruturados (JSON-LD). Falta uma fotografia da sala. */
export const structured = ['DSC00749', 'DSC00802', 'DSC00758', 'DSC00750', 'DSC00730', 'quarto-1', 'quarto-2', 'quarto-4', 'casa-banho-2', 'casa-banho-3'];

/** Nomes descritivos dos ficheiros publicados. */
export const names = {
  DSC00723: 'macas-na-arvore', DSC00730: 'pomar-de-macieiras', DSC00749: 'muro-de-granito-e-piscina',
  DSC00750: 'churrasqueira-e-mesa', DSC00752: 'churrasqueira-acesa', DSC00756: 'piscina-e-espreguicadeiras',
  DSC00758: 'mesa-sob-toldo', DSC00802: 'alpendre-de-granito', DSC00813: 'alpendre-fim-da-tarde',
  DSC00817: 'piscina-ao-fim-da-tarde', DSC01100: 'anoitecer', DSC01613: 'ceu-estrelado', DSC01737: 'lua',
  'video/poster-1080': 'alpendre-quinta-bemboa', 'video/poster-720': 'alpendre-quinta-bemboa-vertical',
};
