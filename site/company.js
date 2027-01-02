// Dados da sociedade exigidos no rodapé e nas páginas legais (CSC art. 171.º).
// Preencher aqui (texto entre plicas). Enquanto forem null, o site mostra marcadores
// ou asteriscos e "npm run check:publish" (e :provisional) falha.
export default {
  sede: null, // sede social
  conservatoria: null, // Conservatória do Registo Comercial
  matricula: null, // n.º de matrícula
  capital: null, // capital social, ex.: '5.000,00 €'
  // Horas de entrada e saída para os dados estruturados.
  checkin: '16:00', // até às 20:00 (Jorge, 2027-01-01)
  checkout: '12:00',
};

/** Reservas em plataformas e redes sociais (rodapé e JSON-LD). */
export const platforms = {
  airbnb: 'https://www.airbnb.com/rooms/23695711',
  booking: 'https://www.booking.com/Share-TlaPIs',
  vrbo: 'https://www.vrbo.com/8640349ha',
  instagram: 'https://www.instagram.com/quinta.bemboa/',
};

/** Perfis oficiais (JSON-LD sameAs). Falta o Facebook. */
export const profiles = [
  'https://www.google.com/maps/place/Quinta+BemBoa/@41.0970281,-7.6636377,17z',
  platforms.airbnb,
  platforms.booking,
  platforms.vrbo,
  platforms.instagram,
];

export const place = { lat: 41.0970281, lng: -7.6636377 };

/** Contactos públicos (rodapé, páginas legais e dados estruturados). */
export const contact = {
  email: 'quintabemboa1@gmail.com',
  phones: ['+351 969 696 203', '+351 967 497 259'],
};
