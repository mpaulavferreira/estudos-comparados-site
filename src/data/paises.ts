// Os 13 países da rede. Dados fixos (não são dados da pesquisa).
// cor: tom vivo inspirado na bandeira, ajustado para ler bem sobre o fundo noturno (rota, pino, destaques).
// fundo: tom mais fechado da bandeira, usado como brilho atrás do título na página do país.
export type Regiao = 'america-latina' | 'africa' | 'europa';
export interface Pais {
  slug: string;
  iso: string; // código numérico ISO 3166 (usado pelo mapa)
  coord: [number, number]; // [longitude, latitude] aproximada da capital
  regiao: Regiao;
  cor: string;
  fundo: string;
  nome: { pt: string; es: string; en: string; fr: string };
}

export const ORIGEM: [number, number] = [-47.88, -15.79]; // Brasília, UnB

export const PAISES: Pais[] = [
  { slug: 'angola', iso: '024', coord: [13.23, -8.84], regiao: 'africa', cor: '#ffcb3d', fundo: '#cc092f', nome: { pt: 'Angola', es: 'Angola', en: 'Angola', fr: 'Angola' } },
  { slug: 'argentina', iso: '032', coord: [-58.38, -34.6], regiao: 'america-latina', cor: '#8ec5f0', fundo: '#3a7ebf', nome: { pt: 'Argentina', es: 'Argentina', en: 'Argentina', fr: 'Argentine' } },
  { slug: 'brasil', iso: '076', coord: [-47.88, -15.79], regiao: 'america-latina', cor: '#f6d23a', fundo: '#0b7a3e', nome: { pt: 'Brasil', es: 'Brasil', en: 'Brazil', fr: 'Brésil' } },
  { slug: 'cabo-verde', iso: '132', coord: [-23.51, 14.93], regiao: 'africa', cor: '#7aa7ff', fundo: '#003893', nome: { pt: 'Cabo Verde', es: 'Cabo Verde', en: 'Cape Verde', fr: 'Cap-Vert' } },
  { slug: 'chile', iso: '152', coord: [-70.67, -33.45], regiao: 'america-latina', cor: '#ff6b6b', fundo: '#0039a6', nome: { pt: 'Chile', es: 'Chile', en: 'Chile', fr: 'Chili' } },
  { slug: 'colombia', iso: '170', coord: [-74.07, 4.71], regiao: 'america-latina', cor: '#fcd116', fundo: '#003893', nome: { pt: 'Colômbia', es: 'Colombia', en: 'Colombia', fr: 'Colombie' } },
  { slug: 'espanha', iso: '724', coord: [-3.7, 40.42], regiao: 'europa', cor: '#ffc400', fundo: '#aa151b', nome: { pt: 'Espanha', es: 'España', en: 'Spain', fr: 'Espagne' } },
  { slug: 'guine-bissau', iso: '624', coord: [-15.6, 11.86], regiao: 'africa', cor: '#ff7a6b', fundo: '#009e49', nome: { pt: 'Guiné-Bissau', es: 'Guinea-Bisáu', en: 'Guinea-Bissau', fr: 'Guinée-Bissau' } },
  { slug: 'mexico', iso: '484', coord: [-99.13, 19.43], regiao: 'america-latina', cor: '#3fbf7f', fundo: '#006847', nome: { pt: 'México', es: 'México', en: 'Mexico', fr: 'Mexique' } },
  { slug: 'mocambique', iso: '508', coord: [32.57, -25.97], regiao: 'africa', cor: '#ffe14d', fundo: '#007168', nome: { pt: 'Moçambique', es: 'Mozambique', en: 'Mozambique', fr: 'Mozambique' } },
  { slug: 'peru', iso: '604', coord: [-77.04, -12.05], regiao: 'america-latina', cor: '#ff5a66', fundo: '#b00d1d', nome: { pt: 'Peru', es: 'Perú', en: 'Peru', fr: 'Pérou' } },
  { slug: 'portugal', iso: '620', coord: [-9.14, 38.72], regiao: 'europa', cor: '#ff6b5c', fundo: '#046a38', nome: { pt: 'Portugal', es: 'Portugal', en: 'Portugal', fr: 'Portugal' } },
  { slug: 'sao-tome-e-principe', iso: '678', coord: [6.73, 0.34], regiao: 'africa', cor: '#ffe14d', fundo: '#12862b', nome: { pt: 'São Tomé e Príncipe', es: 'Santo Tomé y Príncipe', en: 'São Tomé and Príncipe', fr: 'Sao Tomé-et-Principe' } },
];

export const porSlug = (slug: string) => PAISES.find((p) => p.slug === slug);
