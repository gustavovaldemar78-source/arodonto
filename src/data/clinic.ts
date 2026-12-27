export interface NavItem {
  id: string;
  label: string;
  shortLabel?: string;
}

export interface PillarItem {
  id: string;
  icon: 'tooth' | 'sparkles' | 'emergency' | 'shield';
  title: string;
  description: string;
  targetSection: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  isEmergency?: boolean;
  tag: string;
}

export interface StructurePhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  isIllustrative?: boolean;
}

export interface DentistItem {
  id: string;
  name: string;
  specialties: string[];
  photo: string;
  accentColor: string;
  roleLabel: string;
}

export interface StatItem {
  id: string;
  value: number;
  label: string;
  icon: 'award' | 'users' | 'shield' | 'team';
}

export type InsuranceCategory = 'todos' | 'odontoprev' | 'nacionais';

export interface InsuranceItem {
  id: string;
  name: string;
  subtitle?: string;
  logo: string;
  category: 'odontoprev' | 'nacionais';
  keepBoxBg?: boolean;
}

export const CLINIC = {
  name: 'AR Odontologia',
  subtitle: 'CONSULTÓRIO ODONTOLÓGICO',
  tagline: 'Tratamento • Estética • Emergência',
  phoneDisplay: '(41) 4111-2228',
  phoneRaw: '554141112228',
  whatsappDisplay: '(41) 4111-2228',
  addressLine1: 'Av. Da República, Nº 4180, Sala 32 - Parolin',
  addressLine2: 'Curitiba, PR CEP: 80220-430',
  addressCompact: 'Av. Da República, 4180 - Parolin, Curitiba/PR',
  hoursShort: 'Seg - Sex: 09:00 - 19:00 | Sáb: 09:00 - 14:00',
  hoursRows: [
    { day: 'Segunda – Sexta', time: '09:00 – 19:00' },
    { day: 'Sábado', time: '09:00 – 14:00' },
    { day: 'Domingo', time: 'Fechado' },
  ],
  aboutLiteral:
    'AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+da+Rep%C3%BAblica,+4180+-+Parolin,+Curitiba+-+PR,+80220-430',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Av.%20da%20Rep%C3%BAblica%2C%204180%20-%20Parolin%2C%20Curitiba%20-%20PR%2C%2080220-430&t=&z=16&ie=UTF8&iwloc=&output=embed',
  facebookPlaceholder: '#contato',
  copyright: '© 2026 AR Odontologia. Todos os direitos reservados.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'quem-somos', label: 'Quem Somos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'planos', label: 'Planos Credenciados', shortLabel: 'Planos' },
  { id: 'contato', label: 'Contato' },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'tratamento',
    icon: 'tooth',
    title: 'Tratamento Odontológico',
    description:
      'Clínico geral, endodontia, cirurgia oral e próteses com atendimento humanizado.',
    targetSection: 'servicos',
  },
  {
    id: 'estetica',
    icon: 'sparkles',
    title: 'Estética Dental',
    description:
      'Cuidados estéticos odontológicos para valorizar a harmonia e naturalidade do sorriso.',
    targetSection: 'servicos',
  },
  {
    id: 'emergencia',
    icon: 'emergency',
    title: 'Cuidados Emergenciais',
    description:
      'Atendimento ágil e seguro para situações de emergência odontológica em Curitiba.',
    targetSection: 'servicos',
  },
  {
    id: 'convenios',
    icon: 'shield',
    title: '18 Planos Credenciados',
    description:
      'Ampla cobertura de convênios odontológicos para facilitar o cuidado da sua família.',
    targetSection: 'planos',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'clinico-geral',
    name: 'Clínico Geral',
    description:
      'Consultas de rotina, prevenção, limpezas e diagnóstico completo para manter sua saúde bucal em dia.',
    image: '/images/servico-clinico-geral.webp',
    tag: 'Prevenção',
  },
  {
    id: 'endodontia',
    name: 'Endodontia',
    description:
      'Tratamento de canal conduzido com precisão e conforto para preservar a estrutura natural do dente.',
    image: '/images/servico-endodontia.webp',
    tag: 'Canal',
  },
  {
    id: 'cirurgia-oral',
    name: 'Cirurgia Oral',
    description:
      'Procedimentos cirúrgicos realizados com planejamento, rigorosa biossegurança e acompanhamento próximo.',
    image: '/images/servico-cirurgia-oral.webp',
    tag: 'Biossegurança',
  },
  {
    id: 'proteses-odontologicas',
    name: 'Próteses Odontológicas',
    description:
      'Reabilitação oral com próteses planejadas para devolver função mastigatória, conforto e estética.',
    image: '/images/servico-proteses.webp',
    tag: 'Reabilitação',
  },
  {
    id: 'emergencia',
    name: 'Emergência',
    description:
      'Suporte rápido em casos de dor aguda, fraturas ou imprevistos odontológicos durante o horário de atendimento.',
    isEmergency: true,
    tag: 'Urgência',
  },
  {
    id: 'estetica-odontologica',
    name: 'Estética Odontológica',
    description:
      'Tratamentos estéticos personalizados para deixar o seu sorriso mais harmônico, saudável e confiante.',
    image: '/images/servico-estetica.webp',
    tag: 'Harmonia',
  },
];

export const ABOUT_CHECKS = [
  '7 Anos de Experiência',
  'Profissionais Capacitados',
  '18 Convênios Credenciados',
  'Estrutura Moderna',
];

export const STRUCTURE_PHOTOS: StructurePhoto[] = [
  {
    id: 'recepcao',
    title: 'Recepção e Sala de Espera',
    caption: 'Ambiente acolhedor na Av. Da República, Sala 32 — Parolin, Curitiba.',
    image: '/images/estrutura-recepcao.webp',
  },
  {
    id: 'consultorio',
    title: 'Consultório Odontológico',
    caption: 'Sala equipada com cadeira ergonômica, refletor e iluminação clínica dedicada.',
    image: '/images/estrutura-consultorio.webp',
  },
  {
    id: 'biosseguranca',
    title: 'Biossegurança e Esterilização',
    caption: 'Instrumental estéril e protocolos rigorosos de higienização para cada paciente.',
    image: '/images/servico-cirurgia-oral.webp',
    isIllustrative: true,
  },
];

export const DENTISTS: DentistItem[] = [
  {
    id: 'andre-romanelli',
    name: 'Dr. André Romanelli',
    specialties: ['Clínico Geral', 'Odontologia Hospitalar'],
    photo: '/images/equipe-andre-romanelli.webp',
    accentColor: '#02B8BF',
    roleLabel: 'Corpo Clínico',
  },
  {
    id: 'leonardo-youssef',
    name: 'Dr. Leonardo Youssef',
    specialties: ['Endodontia'],
    photo: '/images/equipe-leonardo-youssef.webp',
    accentColor: '#1990CE',
    roleLabel: 'Especialista',
  },
  {
    id: 'jefferson-abe',
    name: 'Dr. Jefferson Abe',
    specialties: ['Implantodontia'],
    photo: '/images/equipe-jefferson-abe.webp',
    accentColor: '#07BC83',
    roleLabel: 'Especialista',
  },
];

export const STATS: StatItem[] = [
  { id: 'anos', value: 7, label: 'Anos de experiência', icon: 'award' },
  { id: 'clientes', value: 967, label: 'Clientes sorrindo', icon: 'users' },
  { id: 'convenios', value: 18, label: 'Convênios', icon: 'shield' },
  { id: 'equipe', value: 5, label: 'Membros da equipe', icon: 'team' },
];

export const INSURANCES: InsuranceItem[] = [
  {
    id: 'dentaluni',
    name: 'DentalUni',
    subtitle: 'Cooperativa Odontológica',
    logo: '/images/planos/dentaluni.png',
    category: 'nacionais',
  },
  {
    id: 'odontoprev',
    name: 'OdontoPrev',
    logo: '/images/planos/odontoprev.png',
    category: 'odontoprev',
  },
  {
    id: 'bradesco-dental',
    name: 'Bradesco Dental',
    logo: '/images/planos/bradesco-dental.png',
    category: 'nacionais',
  },
  {
    id: 'unimed-odonto',
    name: 'Unimed Odonto',
    logo: '/images/planos/unimed-odonto.png',
    category: 'nacionais',
    keepBoxBg: true,
  },
  {
    id: 'odontoserv',
    name: 'OdontoServ',
    subtitle: 'Grupo OdontoPrev',
    logo: '/images/planos/odontoserv.png',
    category: 'odontoprev',
  },
  {
    id: 'odontopam',
    name: 'Odontopam',
    logo: '/images/planos/odontopam.png',
    category: 'nacionais',
  },
  {
    id: 'prontodente',
    name: 'Prontodente',
    subtitle: 'Grupo OdontoPrev',
    logo: '/images/planos/prontodente.png',
    category: 'odontoprev',
  },
  {
    id: 'privian-odonto',
    name: 'Privian Odonto',
    logo: '/images/planos/privian-odonto.png',
    category: 'nacionais',
  },
  {
    id: 'prevident',
    name: 'Prevident',
    subtitle: 'Mais que um plano, um conceito de saúde.',
    logo: '/images/planos/prevident.png',
    category: 'nacionais',
  },
  {
    id: 'ibiodonto',
    name: 'ibiOdonto',
    logo: '/images/planos/ibiodonto.png',
    category: 'nacionais',
  },
  {
    id: 'bb-dental',
    name: 'BB Dental',
    logo: '/images/planos/bb-dental.png',
    category: 'nacionais',
    keepBoxBg: true,
  },
  {
    id: 'inpao-dental',
    name: 'INPAO Dental',
    subtitle: 'A Odontologia Inteligente',
    logo: '/images/planos/inpao-dental.png',
    category: 'nacionais',
  },
  {
    id: 'rede-dental',
    name: 'Rede Dental',
    logo: '/images/planos/rede-dental.png',
    category: 'nacionais',
  },
  {
    id: 'dm-odonto',
    name: 'DM Odonto',
    logo: '/images/planos/dm-odonto.png',
    category: 'nacionais',
  },
  {
    id: 'unna',
    name: 'UNNA',
    subtitle: 'Rede Única',
    logo: '/images/planos/unna.png',
    category: 'nacionais',
  },
  {
    id: 'careplus-dental',
    name: 'CarePlus Dental',
    logo: '/images/planos/careplus-dental.png',
    category: 'nacionais',
  },
  {
    id: 'rchlo-riachuelo',
    name: 'RCHLO Riachuelo',
    logo: '/images/planos/rchlo-riachuelo.png',
    category: 'nacionais',
  },
  {
    id: 'sepao-assist',
    name: 'Sepao Assist',
    subtitle: 'Grupo OdontoPrev',
    logo: '/images/planos/sepao-assist.png',
    category: 'odontoprev',
  },
];

export const INSURANCE_TABS: { id: InsuranceCategory; label: string; count: number }[] = [
  { id: 'todos', label: 'Todos', count: 18 },
  { id: 'odontoprev', label: 'Grupo OdontoPrev', count: 4 },
  { id: 'nacionais', label: 'Outros Convênios', count: 14 },
];
