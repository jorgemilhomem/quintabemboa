// Dados da sociedade exigidos no rodapé e nas páginas legais (CSC art. 171.º).
// Preencher aqui (texto entre plicas). Enquanto forem null, o site mostra marcadores
// ou asteriscos e "npm run check:publish" (e :provisional) falha.
// Fontes: sede e firma, EU VIES para PT509983650 (consulta de 2027-01-02), também Informa D&B e Empresite.
// Matrícula = NIPC 509983650: o n.º de matrícula corresponde ao NIPC (Regulamento do Registo Comercial, Portaria 657-A/2006, art. 8.º, n.º 1, al. a)).
// Conservatória e capital social: por obter (não inventar).
export default {
  sede: 'Centro Cívico, Lote D/E, 5110-125 Armamar', // sede social
  conservatoria: null, // Conservatória do Registo Comercial
  matricula: '509983650', // n.º de matrícula (= NIPC)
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
