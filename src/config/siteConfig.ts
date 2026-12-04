export interface RealReview {
  id: string;
  author: string;
  city?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface MapaItem {
  id: string;
  numero: string;
  materia: string;
  titulo: string;
  resumo: string;
  imageSrc: string;
}

export interface DetailCropItem {
  id: string;
  etiqueta: string;
  titulo: string;
  descricao: string;
  origem: string;
  imageSrc: string;
}

export interface BonusItem {
  id: 'taf' | 'redacao' | 'simulados';
  numero: string;
  titulo: string;
  capaTitulo: string;
  capaSubtitulo: string;
  descricao: string;
  itens: string[];
  aviso?: string;
}

export const SITE_CONFIG = {
  productName: 'Mapa Visual de Aprovação PMPR 2027',
  editionLabel: 'Edição Pré-Edital 2027',
  mapasCountNote: 'Coleção organizada por disciplinas do conteúdo programático previsto',
  checkoutLinks: {
    CHECKOUT_BASICO: 'https://pay.wiapy.com/at9BI8Qmg6O',
    CHECKOUT_COMPLETO: 'https://pay.wiapy.com/8CwNzMkAtBf',
  },
  prices: {
    basico: 17,
    completo: 27,
  },
  support: {
    canalAtendimento: 'Atendimento via e-mail após a confirmação do pedido',
    emailPlaceholder: 'suporte@mapavisualpmpr.com.br',
    horarioAtendimento: 'Segunda a sexta-feira, em horário comercial',
  },
  tracking: {
    metaPixelId: '28632194366455799',
    requireConsentForPageView: false,
    trackInitiateCheckoutOnClick: true,
  },
  // Mantenha vazio enquanto não houver avaliações reais verificadas de compradores.
  // Quando vazio, a seção de avaliações é ocultada automaticamente e substituída pela galeria adicional.
  realReviews: [] as RealReview[],
};

export const MAPAS_AMOSTRA: MapaItem[] = [
  {
    id: 'mapa-001',
    numero: 'Mapa 001',
    materia: 'Língua Portuguesa',
    titulo: 'Emprego do acento indicativo de crase',
    resumo: 'Conceito-chave, teste prático com troca masculina, casos proibidos, obrigatórios e exercícios.',
    imageSrc: '/images/mapas/mapa-001.webp',
  },
  {
    id: 'mapa-002',
    numero: 'Mapa 002',
    materia: 'Língua Portuguesa',
    titulo: 'Concordância verbal',
    resumo: 'Regra geral, sujeito composto, verbos impessoais (haver e fazer), voz passiva e fixação.',
    imageSrc: '/images/mapas/mapa-002.webp',
  },
  {
    id: 'mapa-003',
    numero: 'Mapa 003',
    materia: 'Direito Constitucional',
    titulo: 'Direitos e garantias fundamentais',
    resumo: 'Art. 5º da CF/1988: igualdade, inviolabilidade da casa, reunião, garantias processuais e provas.',
    imageSrc: '/images/mapas/mapa-003.webp',
  },
  {
    id: 'mapa-004',
    numero: 'Mapa 004',
    materia: 'Direito Constitucional',
    titulo: 'Segurança pública: Artigo 144',
    resumo: 'Atribuições da Polícia Militar, Polícia Civil, PF, PRF, PFF, Bombeiros e Polícias Penais.',
    imageSrc: '/images/mapas/mapa-004.webp',
  },
  {
    id: 'mapa-005',
    numero: 'Mapa 005',
    materia: 'Matemática',
    titulo: 'Porcentagem sem complicação',
    resumo: 'Fração e decimal, macetes de cálculo, aumento e desconto percentual e percentuais sucessivos.',
    imageSrc: '/images/mapas/mapa-005.webp',
  },
];

export const DETALHES_MATERIAIS: DetailCropItem[] = [
  {
    id: 'det-conceito',
    etiqueta: 'Conceito-chave',
    titulo: 'Definição direta no início da folha',
    descricao: 'O núcleo da regra aparece logo no topo com destaque visual para você entender a base antes dos detalhes.',
    origem: 'Mapa 001 · Língua Portuguesa',
    imageSrc: '/images/crops/conceito-chave.webp',
  },
  {
    id: 'det-regras',
    etiqueta: 'Regras principais',
    titulo: 'Estrutura clara do que mais cai',
    descricao: 'Os comandos essenciais de cada tema ficam separados em blocos objetivos para consulta rápida.',
    origem: 'Mapa 002 · Língua Portuguesa',
    imageSrc: '/images/crops/regras-principais.webp',
  },
  {
    id: 'det-excecoes',
    etiqueta: 'Exceções',
    titulo: 'Exceções separadas sem confusão',
    descricao: 'Pontos que costumam derrubar candidatos na prova recebem destaque próprio com exemplos e artigos.',
    origem: 'Mapa 003 · Direito Constitucional',
    imageSrc: '/images/crops/excecoes-casa.webp',
  },
  {
    id: 'det-teste',
    etiqueta: 'Teste prático',
    titulo: 'Aplicação imediata em exemplos',
    descricao: 'Passos práticos mostram como testar a regra na frase ou na questão durante a resolução da prova.',
    origem: 'Mapa 001 · Língua Portuguesa',
    imageSrc: '/images/crops/teste-pratico.webp',
  },
  {
    id: 'det-alerta',
    etiqueta: 'Alertas de prova',
    titulo: 'Quadro vermelho contra pegadinhas',
    descricao: 'Chamadas de atenção comparam termos parecidos para evitar erros clássicos de leitura apressada.',
    origem: 'Mapa 002 · Língua Portuguesa',
    imageSrc: '/images/crops/alerta-prova-02.webp',
  },
  {
    id: 'det-exercicios',
    etiqueta: 'Exercícios de fixação',
    titulo: 'Questões rápidas no rodapé da folha',
    descricao: 'Ao terminar a leitura do mapa, você já testa se realmente fixou o conteúdo com itens objetivos.',
    origem: 'Mapa 005 · Matemática',
    imageSrc: '/images/crops/exercicios-05.webp',
  },
  {
    id: 'det-gabarito',
    etiqueta: 'Gabaritos comentados',
    titulo: 'Conferência imediata com justificativa',
    descricao: 'Cada página traz o gabarito comentado com o motivo da resposta certa ou errada e a base normativa.',
    origem: 'Mapa 003 · Direito Constitucional',
    imageSrc: '/images/crops/gabarito-comentado.webp',
  },
];

export const BONUS_LISTA: BonusItem[] = [
  {
    id: 'taf',
    numero: 'Bônus 01',
    titulo: 'Guia de Preparação para o TAF',
    capaTitulo: 'GUIA DE PREPARAÇÃO PARA O TAF',
    capaSubtitulo: 'PMPR 2027',
    descricao:
      'Complementa a preparação teórica com a preparação física para ajudar você a organizar seus treinos com segurança e progressão.',
    itens: [
      'Orientações de preparação física',
      'Testes físicos do concurso anterior',
      'Planejamento de treinos',
      'Checklist de evolução física',
    ],
    aviso:
      'Os critérios físicos oficiais deverão ser atualizados conforme a publicação do novo edital. Este material não substitui avaliação médica ou acompanhamento profissional.',
  },
  {
    id: 'redacao',
    numero: 'Bônus 02',
    titulo: 'Redação Descomplicada',
    capaTitulo: 'REDAÇÃO DESCOMPLICADA',
    capaSubtitulo: 'PMPR 2027',
    descricao:
      'Resolve uma das principais dificuldades dos candidatos, mostrando como estruturar o texto, construir argumentos e evitar erros recorrentes.',
    itens: [
      'Estruturas de redação',
      'Modelos comentados',
      'Técnicas de argumentação',
      'Possíveis temas para praticar',
      'Principais erros a evitar',
    ],
  },
  {
    id: 'simulados',
    numero: 'Bônus 03',
    titulo: 'Simulados Comentados PMPR',
    capaTitulo: 'SIMULADOS COMENTADOS PMPR',
    capaSubtitulo: 'PMPR 2027',
    descricao:
      'Permite que você teste na prática o conhecimento adquirido nos mapas visuais e identifique os pontos que precisam de reforço.',
    itens: [
      'Questões autorais no estilo FGV',
      'Simulados por disciplina',
      'Gabaritos comentados',
      'Controle de desempenho',
      'Identificação dos pontos fracos',
    ],
  },
];
