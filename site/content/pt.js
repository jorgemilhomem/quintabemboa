import company, { contact } from '../company.js';
import { PRICE_PER_NIGHT } from '../../src/shared/rules.js';

const PH = (s) => `<mark class="marker">[${s}]</mark>`;
const CO = (key, label) => company[key] ?? PH(label);

const RULES = [
  'Capacidade máxima de 10 pessoas. Se houver hóspedes não autorizados, é cobrada uma taxa de 150 € por noite por cada pessoa adicional.',
  'Não são permitidos animais, exceto cães de assistência.',
  'É proibido fumar dentro de casa.',
  'Não são permitidas festas nem eventos.',
  'No check-in é obrigatório apresentar o Cartão de Cidadão ou outro documento de identificação. O documento não fica retido nem é copiado.',
  'Durante a estadia não é permitida a entrada de visitantes externos.',
  'A piscina é de uso exclusivo dos hóspedes. As crianças só a podem usar sob supervisão dos responsáveis.',
  'Podemos cobrar os custos de danos ou estragos causados por negligência.',
  'Há câmaras de videovigilância na entrada e no estacionamento. Não há câmaras na zona da piscina.',
];

export default {
  lang: 'pt',
  htmlLang: 'pt-PT',
  ogLocale: 'pt_PT',
  other: { label: 'EN', name: 'English' },
  paths: { home: '/', stay: '/alojamento', winter: '/inverno', book: '/reserva', privacy: '/privacidade', cookies: '/cookies', terms: '/termos', legalNotice: '/aviso-legal' },
  ui: {
    skip: 'Saltar para o conteúdo',
    menu: 'Menu',
    nav: { stay: 'Alojamento', farm: 'A quinta', contact: 'Contactos' },
    book: 'Pedir reserva',
    mobileCall: '(chamada para rede móvel nacional)',
    tbc: '* A confirmar',
    draft: 'Rascunho: este texto ainda não está completo nem validado. Os campos entre parênteses retos estão por preencher.',
    pauseVideo: 'Pausar vídeo',
    playVideo: 'Reproduzir vídeo',
  },
  sticky: { request: 'Enviar pedido', call: 'Ligar' },
  facts: {
    title: 'A casa em factos',
    items: [
      'Casa inteira, só para o seu grupo', 'Até 10 pessoas', '5 quartos, cada um com cama de casal',
      'Casa de banho própria em cada quarto (6 no total)', 'Pavimento radiante', 'Ar condicionado em todos os quartos',
      'Cozinha', 'Internet', 'Estacionamento', 'Carregador para carro elétrico*', 'Um berço de viagem',
      'Mínimo de 2 noites; 3 em julho e agosto', 'Não aceitamos animais, exceto cães de assistência, nem festas ou eventos',
      'A 17 minutos de carro do rio Douro', 'RNET n.º 7580',
    ],
  },
  rules: { title: 'Regras da casa', items: RULES },
  map: {
    eyebrow: 'Localização',
    title: 'Onde estamos',
    address: 'Lugar da Silveira, Arícera, 5110-051 Armamar',
    load: 'Carregar o Google Maps',
    notice: 'Ao carregar o mapa, o seu navegador liga-se à Google, que recebe o seu endereço IP e pode usar cookies.',
    link: 'Abrir no Google Maps',
    frame: 'Mapa com a localização da Quinta BemBoa',
  },
  winter: {
    title: 'Inverno no Douro em família, com chão aquecido',
    description: 'Casa inteira para 10 pessoas em Armamar, com pavimento radiante, ar condicionado e 5 quartos com casa de banho. A 17 minutos do rio Douro.',
    crumb: 'Inverno',
    eyebrow: 'Inverno · Casa inteira',
    h1: 'Inverno perto do Douro, numa casa com chão aquecido.',
    lead: 'A casa toda para a sua família ou grupo, até 10 pessoas, com pavimento radiante e ar condicionado em todos os quartos.',
    link: 'A casa no inverno',
    warmTitle: 'Quente por dentro',
    warm: 'São cinco quartos com cama de casal, cada um com casa de banho própria. O chão é aquecido e há ar condicionado em todos os quartos. A cozinha é para cozinhar e comer juntos, sem horários.',
    fireTitle: 'Lume aceso',
    fire: 'A churrasqueira de granito fica debaixo do toldo, junto à parede de pedra. Acenda-a e prepare o jantar.',
    nightTitle: 'Noites no campo',
    night: 'O anoitecer, o céu estrelado e a lua, vistos da quinta.',
    note: 'Fotografias tiradas no fim do verão.',
    stay: 'Estadia mínima de 2 noites. A quinta fica a cerca de 17 minutos de carro do rio Douro.',
  },
  soon: {
    title: 'Quinta BemBoa: casa inteira para 10 perto do Douro',
    badge: 'Novo site em breve',
    about: 'Uma casa de pedra nas terras altas de Armamar, rodeada de macieiras e cerejeiras. A casa inteira é sua: cinco quartos para até dez pessoas, e uma cozinha completa, para cozinhar ao seu ritmo.',
    contactTitle: 'Fale connosco',
    contact: 'Para datas e informações, escreva-nos por WhatsApp ou email, ou telefone.',
    privacy: 'Privacidade e cookies',
    mailLabel: 'Email',
  },
  crumbs: { home: 'Início', stay: 'A casa', book: 'Pedir reserva', privacy: 'Privacidade', cookies: 'Cookies', terms: 'Termos de reserva', winter: 'Inverno', legalNotice: 'Aviso legal' },
  cta: {
    eyebrow: 'Reserva',
    title: 'Quando quer vir?',
    text: 'Escolha as datas no calendário e envie-nos um pedido sem compromisso. Respondemos por email ou WhatsApp.',
  },
  footer: {
    address: 'Lugar da Silveira, Arícera<br>5110-051 Armamar, Viseu',
    regime: 'RNET n.º 7580',
    house: 'A casa',
    contacts: 'Contactos',
    alsoBook: 'Reservar também em',
    follow: 'Siga-nos',
    instagram: 'Instagram da Quinta BemBoa',
    legal: 'Informação legal',
    legalNotice: 'Aviso legal',
    privacy: 'Política de privacidade',
    cookies: 'Política de cookies',
    terms: 'Termos de reserva',
    cniacc: 'Resolução de litígios: CNIACC, www.cniacc.pt',
    consumer: 'Portal do Consumidor, www.consumidor.gov.pt',
    complaints: 'Livro de Reclamações Eletrónico',
    complaintsPhysical: 'O livro de reclamações físico está disponível na casa.',
    top: 'Topo',
  },
  alt: {
    hero: 'Mesa à sombra junto a um muro de granito, com a piscina e as encostas em frente',
    porch: 'Alpendre de granito com cadeiras de verga, luz do fim da tarde',
    house: 'Alpendre com colunas de granito e sofá de verga',
    outdoor: 'Churrasqueira de granito e mesa sob toldo',
    shade: 'Mesa e churrasqueira debaixo do toldo, com a piscina ao lado',
    orchards: 'Fila de macieiras carregadas de maçã',
    apples: 'Maçãs amarelas na árvore',
    orchard: 'Fila de macieiras carregadas de maçã',
    pool: 'Piscina ao fim da tarde, com espreguiçadeiras',
    stars: 'Céu noturno cheio de estrelas',
    moon: 'Lua no céu escuro, junto à silhueta de uma árvore',
    poolHills: 'Muro de granito e mesa à sombra, com a piscina e as encostas em frente',
    poolLoungers: 'Piscina com escada e espreguiçadeiras, em frente às encostas',
    poolEvening: 'Piscina ao fim da tarde, com espreguiçadeiras',
    room: (n) => `Quarto ${n}, cama de casal`,
    bathroom: (n) => `Casa de banho ${n}`,
    fire: 'Churrasqueira de granito com o lume aceso, junto a um muro de pedra',
    dusk: 'Horizonte ao anoitecer, com uma luz de jardim acesa',
    poster: 'Alpendre de colunas de granito com sofá de verga, ao fim da tarde',
    logo: 'Quinta BemBoa',
  },
  home: {
    title: 'Quinta BemBoa: casa inteira para 10 perto do Douro',
    description: 'Casa inteira em Armamar: 5 quartos com casa de banho, até 10 pessoas, cozinha completa, entre pomares, a cerca de 17 minutos de carro do rio Douro.',
    eyebrow: 'Armamar · Douro',
    h1: 'Uma quinta entre pomares de maçã, a 17 minutos do rio Douro.',
    facts: ['5 quartos', '10 hóspedes', 'Piscina para os dias de calor', 'Pavimento radiante e ar condicionado'],
    seeStay: 'Ver alojamento',
    farm: {
      eyebrow: 'A quinta',
      title: 'Uma casa de pedra no meio do pomar.',
      p: [
        'A casa fica nas terras altas de Armamar, rodeada de macieiras e cerejeiras. Das varandas veem-se os pomares e as encostas.',
        'São cinco quartos para até dez pessoas, com ar condicionado e pavimento radiante. Venha em casal ou em família, descanse no sossego do campo e aproveite para conhecer o Douro.',
      ],
      tag: 'Alpendre · fim da tarde',
    },
    day: {
      eyebrow: 'Um dia na quinta',
      title: 'Do pomar à noite estrelada.',
      steps: {
        orchard: ['No pomar', 'Filas de macieiras carregadas de maçã.'],
        porch: ['No alpendre', 'Pedra, sombra e cadeiras de verga.'],
        pool: ['Na piscina', 'O fim da tarde junto à água.'],
        stars: ['Noite', 'O céu cheio de estrelas.'],
        moon: ['Lua', 'A lua no céu escuro.'],
      },
    },
    stay: {
      eyebrow: 'Alojamento',
      title: 'A casa é toda sua.',
      cards: {
        house: ['Casa inteira', '5 quartos, até 10 hóspedes', 'Há cinco camas de casal, seis casas de banho e uma cozinha completa. Todos os quartos têm ar condicionado.'],
        outdoor: ['Exterior', 'Refeições ao ar livre', 'Acenda a churrasqueira de granito e jante à mesa, debaixo do toldo, junto à piscina.'],
      },
    },
    gallery: { shade: 'À sombra, junto à piscina', orchards: 'Pomares de maçã', apples: 'Maçã em setembro' },
  },
  stay: {
    title: 'A casa: 5 quartos com casa de banho, Armamar',
    description: 'Casa inteira em Armamar: 5 quartos com casa de banho própria, até 10 pessoas, piscina exterior e churrasqueira.',
    eyebrow: 'Alojamento · Casa inteira',
    h1: 'Cinco quartos numa casa de pedra, entre pomares.',
    lead: 'A casa recebe até 10 pessoas, com pavimento radiante e ar condicionado em todos os quartos. Nos dias de calor há a piscina.',
    heroTag: 'Piscina e encostas',
    roomsEyebrow: 'Os quartos',
    roomsTitle: 'Em cada quarto, uma cama de casal e casa de banho própria.',
    room: 'Quarto',
    roomText: 'Cama de casal e casa de banho própria.',
    bathsEyebrow: 'Casas de banho',
    infoEyebrow: 'Informação',
    info: [
      ['Hóspedes', 'Até 10 pessoas'],
      ['Quartos e camas', '5 quartos, 5 camas de casal'],
      ['Casas de banho', '6 no total. Cada quarto tem a sua.'],
      ['Conforto', 'Pavimento radiante. Ar condicionado em todos os quartos.'],
      ['Piscina', 'Exterior, para os dias de calor. Não é aquecida.'],
      ['Estadia mínima', '2 noites. 3 noites em julho e agosto.'],
      ['Chegada e saída', 'Entrada das 16h às 20h. Saída até às 12h.'],
      ['Estacionamento e internet', 'O estacionamento é gratuito e a internet é rápida.'],
      ['Berço de viagem', 'Temos um berço de viagem.'],
      ['Livro de Reclamações', 'Disponível na quinta e em formato eletrónico.'],
      ['Localização', 'Lugar da Silveira, Arícera, Armamar. Convém vir de carro. O rio Douro fica a cerca de 17 minutos e o aeroporto do Porto a cerca de 1h25*.'],
    ],
    priceEyebrow: 'Por noite, preço fixo, IVA incluído',
    price: `${PRICE_PER_NIGHT} €`,
    priceText: 'Preço da casa inteira, por noite, igual em todas as épocas. IVA incluído. Não há taxa de limpeza.',
    priceMin: 'Estadia mínima de 2 noites; 3 noites em julho e agosto.',
    priceCta: 'Ver datas e pedir reserva',
    outdoorEyebrow: 'Exterior',
    outdoor: { poolLoungers: 'Piscina e encostas', poolEvening: 'Piscina ao fim da tarde' },
  },
  book: {
    title: 'Quinta BemBoa · Pedir reserva',
    description: 'Escolha as datas e envie um pedido de reserva sem compromisso e sem pagamento.',
    eyebrow: 'Reserva',
    h1: 'Diga-nos quando quer vir.',
    lead: 'Este é um pedido sem compromisso: ainda não é uma reserva e não paga nada. Só há contrato depois de confirmarmos por escrito e de aceitar a nossa confirmação.',
    calendarLabel: 'Calendário de disponibilidade',
    prev: 'Mês anterior',
    next: 'Mês seguinte',
    legend: { free: 'Livre', yours: 'A sua estadia', booked: 'Ocupado (riscado)' },
    note: 'As datas do calendário são indicativas* e podem ter algumas horas de atraso. Confirmamos a disponibilidade por escrito.',
    noScript: 'O calendário e o envio pelo site precisam de JavaScript. Escreva-nos por <a href="https://wa.me/351969696203">WhatsApp</a> ou para <a href="mailto:quintabemboa1@gmail.com">quintabemboa1@gmail.com</a>.',
    f: {
      checkin: 'Chegada', checkout: 'Saída', name: 'Nome', namePh: 'Nome completo', guests: 'N.º de hóspedes',
      email: 'Email', emailPh: 'nome@exemplo.com', phone: 'Telefone ou WhatsApp', phonePh: '+351 …',
      country: 'País', countryPh: 'País de residência', message: 'Mensagem (opcional)',
      messagePh: 'Hora de chegada, pedidos, dúvidas',
      source: 'Como nos encontrou? (opcional)',
      sources: [['', 'Escolher'], ['google', 'Google'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['booking', 'Booking.com'], ['airbnb', 'Airbnb ou Vrbo'], ['friends', 'Amigos ou família'], ['other', 'Outro']], website: 'Não preencher',
      newsletter: 'Quero receber novidades e ofertas da Quinta BemBoa por email. Posso cancelar a qualquer momento.',
      privacy: 'Usamos os seus dados só para responder a este pedido. Responsável: Maçã BemBoa, Lda. <a href="/privacidade">Política de privacidade</a> · <a href="/termos">Termos de reserva</a>',
      required: 'Os campos marcados como obrigatórios são necessários para responder.',
      submit: 'Enviar pedido',
    },
    js: {
      locale: 'pt-PT', firstDay: 1,
      pickIn: 'Escolha o dia de chegada no calendário.',
      pickOut: 'Chegada a {in}. Escolha agora o dia de saída.',
      stay: 'Chegada a {in} · saída a {out}',
      night: 'noite', nights: 'noites',
      estimate: `{count} · mínimo de {min} noites. Total: {total} € (IVA incluído).`,
      minWarn: 'A estadia mínima para estas datas é de {min} noites.',
      booked: 'ocupado', arrival: 'chegada', departure: 'saída', selected: 'na sua estadia', unavailable: 'indisponível',
      money: { group: '' },
      noAvail: 'A disponibilidade online não está disponível neste momento. Pode enviar o pedido; confirmamos as datas por escrito.',
      partial: 'A disponibilidade mostrada pode estar incompleta. Confirmamos as datas por escrito.',
      errDates: 'Escolha a data de chegada e a de saída.',
      errPast: 'A data de chegada já passou ou está demasiado distante.',
      errOrder: 'A saída tem de ser depois da chegada.',
      errBooked: 'Há noites ocupadas nestas datas. Escolha outras.',
      errFields: 'Verifique os campos assinalados.',
      sending: 'A enviar…',
      ok: 'O seu pedido foi enviado. Esta mensagem não confirma a reserva: respondemos por email ou WhatsApp.',
      unavailable: 'Essas datas deixaram de estar disponíveis. Escolha outras no calendário.',
      rateLimited: 'Recebemos demasiados pedidos em pouco tempo e este não foi enviado. Tente mais tarde ou contacte-nos diretamente.',
      notSent: 'O seu pedido não foi enviado.',
      unknown: 'Não conseguimos confirmar se o pedido foi enviado.',
      fallback: 'Escreva-nos com o pedido já preenchido:',
      wa: 'Enviar por WhatsApp', mail: 'Enviar por email',
      subject: 'Pedido de reserva {in} a {out}',
      bodyIntro: 'Olá, gostaria de pedir reserva na Quinta BemBoa.',
      labels: { checkin: 'Chegada', checkout: 'Saída', guests: 'Hóspedes', name: 'Nome', email: 'Email', phone: 'Telefone', country: 'País', message: 'Mensagem' },
    },
  },
  notFound: { title: 'Página não encontrada · Quinta BemBoa', h1: 'Esta página não existe.', lead: 'O endereço pode ter mudado.', home: 'Voltar ao início' },
  legal: {
    soon: {
      title: 'Privacidade e cookies · Quinta BemBoa', description: 'Como a Quinta BemBoa trata os seus dados quando nos contacta, os cookies deste site e o mapa do Google.', h1: 'Privacidade e cookies',
      html: `
<p><strong>Responsável:</strong> Maçã BemBoa, Lda, NIPC 509983650, ${CO('sede', 'SEDE')}. Contacto para dados: <a href="mailto:info@quintabemboa.com">info@quintabemboa.com</a>.</p>
<h2>Que dados e para quê</h2>
<ul>
<li><strong>Contacto</strong> por telefone, WhatsApp ou email: usamos os dados que nos enviar para lhe responder. Fundamento: diligências pré-contratuais a seu pedido (art. 6.º, n.º 1, al. b) do RGPD). Conservação: 12 meses se não houver reserva.</li>
<li><strong>Segurança do site</strong> (registos técnicos, IP): interesse legítimo. Conservação: até 7 dias (registos do Cloudflare Workers).</li>
<li><strong>Videovigilância exterior</strong> no estacionamento e no portão de entrada da quinta: segurança de pessoas e bens; interesse legítimo; conservação de 30 dias, sendo as imagens destruídas nas 48 horas seguintes ao termo desse prazo.</li>
</ul>
<h2 id="cookies">Cookies e armazenamento</h2>
<p>Este site não usa cookies de publicidade nem de análise, e o seu código não grava cookies nem dados no seu navegador. O serviço de alojamento e segurança (Cloudflare) pode usar o estritamente necessário: o cookie __cf_bm, da Cloudflare, de proteção contra tráfego automatizado, que expira ao fim de 30 minutos de inatividade.</p>
<h2>Mapa</h2>
<p>O mapa do Google Maps só é carregado se carregar no botão. Nesse momento a Google (Google Ireland Limited) recebe o seu endereço IP e dados do navegador, pode usar cookies e trata esses dados segundo a sua própria política de privacidade. Se não carregar, nada é pedido à Google.</p>
<h2>Quem recebe</h2>
<p>Cloudflare (alojamento e segurança do site), Google (email Gmail) e Resend (Plus Five Five, Inc.; envio dos emails do formulário de reserva). Se nos contactar por WhatsApp (Meta) ou telefone, aplicam-se também as condições desses serviços. Alguns prestadores podem tratar dados nos EUA, com base em o Quadro UE-EUA de Privacidade de Dados (decisão de adequação da Comissão Europeia de 10 de julho de 2023) e/ou cláusulas contratuais-tipo.</p>
<h2>Os seus direitos</h2>
<p>Acesso, retificação, apagamento, limitação, portabilidade e oposição. Pode reclamar junto da CNPD (<a href="https://www.cnpd.pt">www.cnpd.pt</a>) ou da autoridade do seu país.</p>
<p>Atualizada em 2 de janeiro de 2027.</p>`,
    },
    privacy: {
      title: 'Política de privacidade · Quinta BemBoa', description: 'Que dados pessoais a Quinta BemBoa trata nos pedidos de reserva e na estadia, para quê, durante quanto tempo e quais os seus direitos.', h1: 'Política de privacidade',
      html: `
<p><strong>Responsável:</strong> Maçã BemBoa, Lda, NIPC 509983650, ${CO('sede', 'SEDE')}. Contacto para dados: <a href="mailto:info@quintabemboa.com">info@quintabemboa.com</a>.</p>
<h2>Que dados e para quê</h2>
<ul>
<li><strong>Pedido de reserva</strong> (nome, email, telefone, país, datas, número de hóspedes, mensagem e, se o indicar, como nos encontrou; se chegar por uma ligação de campanha, a origem dessa ligação): responder e preparar o contrato. Fundamento: diligências pré-contratuais (art. 6.º, n.º 1, al. b) do RGPD). Conservação: 12 meses se não houver reserva.</li>
<li><strong>Reserva e estadia:</strong> executar o contrato e cumprir obrigações fiscais e legais (art. 6.º, n.º 1, als. b) e c)). Conservação: 10 anos, prazo legal de conservação da contabilidade e da faturação (art. 52.º do CIVA).</li>
<li><strong>Hóspedes estrangeiros:</strong> a lei obriga-nos a comunicar a chegada e a saída às autoridades (SIBA), em 3 dias úteis. Os dados de identificação são recolhidos no check-in e os boletins são conservados por um máximo de 1 ano.</li>
<li><strong>Newsletter:</strong> só com o seu consentimento, que pode retirar a qualquer momento.</li>
<li><strong>Segurança do site</strong> (registos técnicos, IP): interesse legítimo. Conservação: até 7 dias (registos do Cloudflare Workers).</li>
<li><strong>Videovigilância exterior</strong> no estacionamento e no portão de entrada: segurança de pessoas e bens; interesse legítimo; conservação de 30 dias, sendo as imagens destruídas nas 48 horas seguintes ao termo desse prazo.</li>
</ul>
<h2>Mapa</h2>
<p>O mapa do Google Maps só é carregado se carregar no botão. Nesse momento a Google (Google Ireland Limited) recebe o seu endereço IP e dados do navegador, pode usar cookies e trata esses dados segundo a sua própria política de privacidade.</p>
<h2>Quem recebe</h2>
<p>Cloudflare (alojamento e segurança do site), Google (email Gmail), Resend (Plus Five Five, Inc.; envio dos emails do formulário de reserva) e autoridades quando a lei o exige. Se nos contactar por WhatsApp (Meta) ou por telefone, aplicam-se também as condições desses serviços.</p>
<h2>Fora do Espaço Económico Europeu</h2>
<p>Alguns prestadores podem tratar dados nos EUA, com base em o Quadro UE-EUA de Privacidade de Dados (decisão de adequação da Comissão Europeia de 10 de julho de 2023) e/ou cláusulas contratuais-tipo.</p>
<h2>Os seus direitos</h2>
<p>Acesso, retificação, apagamento, limitação, portabilidade, oposição e retirada do consentimento. Pode reclamar junto da CNPD (<a href="https://www.cnpd.pt">www.cnpd.pt</a>) ou da autoridade do seu país.</p>
<p>Os campos obrigatórios do formulário são necessários para responder. Não há decisões automatizadas.</p>
<p>Atualizada em 2 de janeiro de 2027.</p>`,
    },
    legalNotice: {
      title: 'Aviso legal · Quinta BemBoa', description: 'Identificação da Maçã BemBoa, Lda, que explora a Quinta BemBoa, registo RNET, contactos, Livro de Reclamações, resolução de litígios de consumo e direitos de autor.', h1: 'Aviso legal',
      html: `
<h2>Identificação</h2>
<ul>
<li><strong>Entidade exploradora e proprietária:</strong> Maçã BemBoa, Lda</li>
<li><strong>NIPC:</strong> 509983650</li>
<li><strong>Sede:</strong> ${CO('sede', 'SEDE')}</li>
<li><strong>Conservatória do Registo Comercial:</strong> ${CO('conservatoria', 'CONSERVATÓRIA')}, n.º ${CO('matricula', 'MATRÍCULA')}</li>
<li><strong>Capital social:</strong> ${CO('capital', 'CAPITAL')}</li>
</ul>
<h2>Empreendimento turístico</h2>
<p>Quinta BemBoa, Lugar da Silveira, Arícera, 5110-051 Armamar, Viseu. Turismo no Espaço Rural, Agroturismo, RNET n.º 7580 (Registo Nacional de Empreendimentos Turísticos).</p>
<h2>Contactos</h2>
<ul>
<li>Email: <a href="mailto:${contact.email}">${contact.email}</a></li>
${contact.phones.map((x) => `<li>Telefone: <a href="tel:${x.replace(/ /g, '')}">${x}</a> (chamada para rede móvel nacional)</li>`).join('\n')}
</ul>
<h2 id="reclamacoes">Livro de Reclamações</h2>
<p>Pode apresentar a sua reclamação no <a href="https://www.livroreclamacoes.pt" rel="noopener">Livro de Reclamações Eletrónico</a>. O livro de reclamações físico está disponível na casa.</p>
<h2>Resolução de litígios de consumo</h2>
<p>Em caso de litígio de consumo, pode recorrer ao CNIACC, Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (<a href="https://www.cniacc.pt" rel="noopener">www.cniacc.pt</a>). Mais informação em <a href="https://www.consumidor.gov.pt" rel="noopener">www.consumidor.gov.pt</a>.</p>
<h2>Direitos de autor e imagens</h2>
<p>Os conteúdos deste site e a marca Quinta BemBoa estão protegidos por direitos de autor e de propriedade industrial. Os textos, fotografias, vídeos e o logótipo não podem ser reproduzidos sem autorização escrita.</p>
<p>Dados pessoais: ver a <a href="/privacidade">Política de privacidade</a>.<!--full--> Condições de reserva: ver os <a href="/termos">Termos de reserva</a>.<!--/full--></p>
<p>Atualizado em 2 de janeiro de 2027.</p>`,
    },
    cookies: {
      title: 'Cookies e armazenamento · Quinta BemBoa', description: 'O site da Quinta BemBoa não usa cookies de publicidade nem de análise. O que é usado e quando o mapa do Google é carregado.', h1: 'Cookies e armazenamento',
      html: `
<p>Este site não usa cookies de publicidade nem de análise. O código do site não grava cookies nem dados no armazenamento do seu navegador.</p>
<p>O serviço de alojamento e segurança (Cloudflare) pode usar o estritamente necessário ao funcionamento e à proteção do site: o cookie __cf_bm, da Cloudflare, de proteção contra tráfego automatizado, que expira ao fim de 30 minutos de inatividade.</p>
<p>O mapa do Google Maps só é carregado se carregar no botão. A partir daí a Google pode usar cookies no seu navegador. Se não carregar, nada é pedido à Google.</p>
<p>Ao abrir ligações para o WhatsApp ou outros serviços, sai do nosso site.</p>
<p>Atualizada em 2 de janeiro de 2027.</p>`,
    },
    terms: {
      title: 'Termos de reserva · Quinta BemBoa', description: 'Condições dos pedidos de reserva da Quinta BemBoa: preço, pagamento, cancelamento, chegada, saída e regras da casa.', h1: 'Termos de reserva',
      html: `
<p>Pode guardar ou imprimir esta página.</p>
<ol>
<li><strong>Quem somos:</strong> Maçã BemBoa, Lda, NIPC 509983650, ${CO('sede', 'SEDE')}, matriculada na Conservatória do Registo Comercial de ${CO('conservatoria', 'CONSERVATÓRIA')} sob o n.º ${CO('matricula', 'MATRÍCULA')}, capital social ${CO('capital', 'CAPITAL')}. Quinta BemBoa, Lugar da Silveira, Arícera, 5110-051 Armamar. RNET n.º 7580.</li>
<li><strong>Reserva:</strong> o formulário é um pedido. A reserva só fica feita quando aceitar a nossa confirmação escrita. Até lá, não existe qualquer compromisso.</li>
<li><strong>Preço:</strong> ${PRICE_PER_NIGHT} € por noite para a casa inteira, com IVA incluído. Não há taxa de limpeza. Estadia mínima de 2 noites (3 em julho e agosto).</li>
<li><strong>Pagamento e sinal:</strong> as condições de pagamento, incluindo o sinal, se houver, são indicadas por escrito na proposta de reserva, antes de se vincular.</li>
<li><strong>Cancelamento por si:</strong> as regras de cancelamento e de reembolso são indicadas por escrito na proposta de reserva, antes de se vincular. Por se tratar de alojamento com datas marcadas, não há direito de livre resolução (art. 17.º, n.º 1, al. k) do DL 24/2014).</li>
<li><strong>Cancelamento por nós:</strong> as condições de cancelamento e de reembolso são indicadas por escrito na proposta de reserva, antes de se vincular.</li>
<li><strong>Chegada e saída:</strong> entrada a partir das 16h até às 20h; saída até às 12h. Identificação de todos os hóspedes à chegada.</li>
<li><strong>Regras da casa:</strong> ${RULES.join(' ')}</li>
<li><strong>Piscina:</strong> não é aquecida; sem nadador-salvador.</li>
<li><strong>Período de funcionamento:</strong> aberto todo o ano.</li>
<li><strong>Reclamações e litígios:</strong> <a href="https://www.livroreclamacoes.pt">Livro de Reclamações Eletrónico</a>; CNIACC, Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (<a href="https://www.cniacc.pt">www.cniacc.pt</a>). Aplica-se a lei portuguesa, sem prejuízo da proteção imperativa do país de residência do consumidor.</li>
</ol>`,
    },
  },
};
