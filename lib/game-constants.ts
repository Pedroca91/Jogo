import { GameState, AcademicCourse, BusinessType, GameEvent, EventType, Mission, Property, Vehicle, Skill, OwnedBusiness } from './game-types';

export const INTRO_TEXT = `Parabéns! Hoje você completa 18 anos. Seu pai, um empresário bem-sucedido, te chama para uma conversa séria.

"Filho, chegou a hora de você começar sua vida adulta. Tenho duas propostas para você..." - diz ele.

Ele te oferece duas opções que mudarão sua vida para sempre. Escolha com sabedoria!`;

export const GAME_CONFIG = {
  startingAge: 18,
  endingAge: 35,
  startingMoney: 0,
  entrepreneurStartingMoney: 100000,
  academicAllowance: 3000,
  minimumWage: 1412,
};

export const ACADEMIC_COURSES = [
  {
    id: 'engenharia',
    name: 'Engenharia',
    icon: '⚙️',
    duration: 5,
    difficulty: 'alta',
    description: 'Alta dificuldade, ótimos salários',
    averageSalary: 12000,
  },
  {
    id: 'administracao',
    name: 'Administração',
    icon: '📊',
    duration: 4,
    difficulty: 'media',
    description: 'Versátil, bons salários',
    averageSalary: 8000,
  },
  {
    id: 'direito',
    name: 'Direito',
    icon: '⚖️',
    duration: 5,
    difficulty: 'alta',
    description: 'Concorrido, altos salários',
    averageSalary: 15000,
  },
  {
    id: 'medicina',
    name: 'Medicina',
    icon: '🩺',
    duration: 6,
    difficulty: 'muito_alta',
    description: 'Extremamente difícil, melhores salários',
    averageSalary: 25000,
  },
];

export const BUSINESS_TYPES = [
  {
    id: 'hamburgueria',
    name: 'Hamburgueria',
    icon: '🍔',
    initialInvestment: 60000,
    monthlyExpenses: 5000,
    revenueRange: [8000, 15000],
    risk: 'Médio',
    description: 'Negócio tradicional, demanda constante',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: '🛒',
    initialInvestment: 30000,
    monthlyExpenses: 3000,
    revenueRange: [5000, 20000],
    risk: 'Médio-Alto',
    description: 'Baixo investimento, alto potencial',
  },
  {
    id: 'startup',
    name: 'Startup Tech',
    icon: '💻',
    initialInvestment: 80000,
    monthlyExpenses: 8000,
    revenueRange: [0, 50000],
    risk: 'Muito Alto',
    description: 'Alto risco, altíssimo retorno',
  },
  {
    id: 'franquia',
    name: 'Franquia',
    icon: '🏪',
    initialInvestment: 90000,
    monthlyExpenses: 7000,
    revenueRange: [12000, 18000],
    risk: 'Baixo',
    description: 'Modelo comprovado, receita estável',
  },
];

export const HOUSING_OPTIONS = [
  {
    id: 'parents',
    name: 'Casa dos Pais',
    icon: '🏠',
    cost: 0,
    reputationImpact: -10,
    description: 'Econômico, mas afeta sua reputação',
  },
  {
    id: 'republic',
    name: 'República',
    icon: '🏢',
    cost: 800,
    reputationImpact: 0,
    description: 'Dividir despesas com outros',
  },
  {
    id: 'apartment',
    name: 'Apartamento',
    icon: '🏙️',
    cost: 1500,
    reputationImpact: 5,
    description: 'Independência total',
  },
];

// Academic Events
export const ACADEMIC_EVENTS: GameEvent[] = [
  {
    id: 'prova_dificil',
    type: 'academic',
    title: 'Prova Difícil!',
    description: 'Você tem uma prova muito difícil amanhã. O que você faz?',
    choices: [
      {
        text: 'Estudar a noite toda',
        impact: { money: 0, reputation: 5, mentalHealth: -10 },
      },
      {
        text: 'Estudar um pouco e dormir',
        impact: { money: 0, reputation: 0, mentalHealth: 0 },
      },
      {
        text: 'Colar na prova',
        impact: { money: 0, reputation: -15, mentalHealth: 5 },
      },
      {
        text: 'Faltar a prova',
        impact: { money: 0, reputation: -10, mentalHealth: 10 },
      },
    ],
  },
  {
    id: 'festa_faculdade',
    type: 'academic',
    title: 'Festa na Faculdade!',
    description: 'Seus amigos estão organizando uma festa épica. Ir ou não ir?',
    choices: [
      {
        text: 'Ir e aproveitar muito',
        impact: { money: -500, reputation: 10, mentalHealth: 15 },
      },
      {
        text: 'Ir mas voltar cedo',
        impact: { money: -200, reputation: 5, mentalHealth: 5 },
      },
      {
        text: 'Ficar em casa estudando',
        impact: { money: 0, reputation: -5, mentalHealth: -5 },
      },
      {
        text: 'Organizar uma festa rival',
        impact: { money: -2000, reputation: 20, mentalHealth: 10 },
      },
    ],
  },
  {
    id: 'estagio_oportunidade',
    type: 'academic',
    title: 'Oportunidade de Estágio!',
    description: 'Uma empresa oferece um estágio. Aceitar significa menos tempo para estudar.',
    choices: [
      {
        text: 'Aceitar o estágio',
        impact: { money: 1500, reputation: 10, mentalHealth: -10 },
      },
      {
        text: 'Recusar e focar nos estudos',
        impact: { money: 0, reputation: 0, mentalHealth: 5 },
      },
      {
        text: 'Negociar meio período',
        impact: { money: 800, reputation: 5, mentalHealth: -5 },
      },
      {
        text: 'Pedir indicação do pai',
        impact: { money: 2000, reputation: -5, mentalHealth: 0 },
      },
    ],
  },
  {
    id: 'trabalho_grupo',
    type: 'academic',
    title: 'Trabalho em Grupo',
    description: 'Seu grupo é péssimo e ninguém quer fazer nada. O que fazer?',
    choices: [
      {
        text: 'Fazer tudo sozinho',
        impact: { money: 0, reputation: 5, mentalHealth: -15 },
      },
      {
        text: 'Cobrar o grupo e dividir',
        impact: { money: 0, reputation: 0, mentalHealth: -5 },
      },
      {
        text: 'Comprar um trabalho pronto',
        impact: { money: -500, reputation: -10, mentalHealth: 10 },
      },
      {
        text: 'Entregar incompleto',
        impact: { money: 0, reputation: -5, mentalHealth: 0 },
      },
    ],
  },
];

// Entrepreneur Events
export const ENTREPRENEUR_EVENTS: GameEvent[] = [
  {
    id: 'cliente_insatisfeito',
    type: 'entrepreneur',
    title: 'Cliente Insatisfeito!',
    description: 'Um cliente está reclamando publicamente do seu negócio nas redes sociais.',
    choices: [
      {
        text: 'Oferecer reembolso total',
        impact: { money: -1000, reputation: 10, mentalHealth: -5 },
      },
      {
        text: 'Ignorar a reclamação',
        impact: { money: 0, reputation: -15, mentalHealth: 0 },
      },
      {
        text: 'Resolver pessoalmente',
        impact: { money: -500, reputation: 15, mentalHealth: -10 },
      },
      {
        text: 'Processar por difamação',
        impact: { money: -3000, reputation: -5, mentalHealth: -15 },
      },
    ],
  },
  {
    id: 'oportunidade_expansao',
    type: 'entrepreneur',
    title: 'Oportunidade de Expansão!',
    description: 'Surgiu a chance de abrir uma segunda unidade do seu negócio.',
    choices: [
      {
        text: 'Investir tudo na expansão',
        impact: { money: -50000, reputation: 15, mentalHealth: -10 },
      },
      {
        text: 'Expandir com cautela',
        impact: { money: -25000, reputation: 10, mentalHealth: -5 },
      },
      {
        text: 'Esperar o momento certo',
        impact: { money: 0, reputation: 0, mentalHealth: 5 },
      },
      {
        text: 'Buscar investidor',
        impact: { money: 10000, reputation: 5, mentalHealth: 0 },
      },
    ],
  },
  {
    id: 'funcionario_problema',
    type: 'entrepreneur',
    title: 'Problema com Funcionário',
    description: 'Um funcionário importante está pedindo aumento ou vai sair.',
    choices: [
      {
        text: 'Dar o aumento pedido',
        impact: { money: -2000, reputation: 5, mentalHealth: 0 },
      },
      {
        text: 'Negociar benefícios',
        impact: { money: -500, reputation: 5, mentalHealth: -5 },
      },
      {
        text: 'Deixar ele sair',
        impact: { money: 0, reputation: -5, mentalHealth: -10 },
      },
      {
        text: 'Promover ele a sócio',
        impact: { money: -5000, reputation: 15, mentalHealth: 5 },
      },
    ],
  },
  {
    id: 'proposta_ilicita',
    type: 'entrepreneur',
    title: 'Proposta Suspeita...',
    description: 'Alguém oferece um "esquema" para pagar menos impostos. E aí?',
    choices: [
      {
        text: 'Aceitar o esquema',
        impact: { money: 10000, reputation: -20, mentalHealth: -15 },
      },
      {
        text: 'Recusar educadamente',
        impact: { money: 0, reputation: 5, mentalHealth: 5 },
      },
      {
        text: 'Denunciar às autoridades',
        impact: { money: 0, reputation: 15, mentalHealth: 0 },
      },
      {
        text: 'Pedir mais detalhes',
        impact: { money: 0, reputation: -5, mentalHealth: -5 },
      },
    ],
  },
  {
    id: 'concorrencia_agressiva',
    type: 'entrepreneur',
    title: 'Concorrência Agressiva!',
    description: 'Um concorrente abriu do lado e está cobrando mais barato.',
    choices: [
      {
        text: 'Guerra de preços',
        impact: { money: -5000, reputation: 0, mentalHealth: -15 },
      },
      {
        text: 'Focar em qualidade',
        impact: { money: -2000, reputation: 10, mentalHealth: -5 },
      },
      {
        text: 'Marketing agressivo',
        impact: { money: -8000, reputation: 15, mentalHealth: -10 },
      },
      {
        text: 'Propor sociedade',
        impact: { money: 0, reputation: 5, mentalHealth: 5 },
      },
    ],
  },
];

// General Life Events
export const GENERAL_EVENTS: GameEvent[] = [
  {
    id: 'relacionamento_novo',
    type: 'general',
    title: 'Novo Interesse Amoroso!',
    description: 'Você conheceu alguém interessante. O que fazer?',
    choices: [
      {
        text: 'Investir no relacionamento',
        impact: { money: -1000, reputation: 5, mentalHealth: 15 },
      },
      {
        text: 'Ir com calma',
        impact: { money: -300, reputation: 0, mentalHealth: 5 },
      },
      {
        text: 'Focar na carreira agora',
        impact: { money: 0, reputation: 0, mentalHealth: -5 },
      },
      {
        text: 'Ficar com várias pessoas',
        impact: { money: -500, reputation: -5, mentalHealth: 10 },
      },
    ],
  },
  {
    id: 'saude_problema',
    type: 'general',
    title: 'Problema de Saúde',
    description: 'Você está se sentindo muito cansado e estressado ultimamente.',
    choices: [
      {
        text: 'Fazer check-up completo',
        impact: { money: -2000, reputation: 0, mentalHealth: 15 },
      },
      {
        text: 'Tirar férias',
        impact: { money: -3000, reputation: 0, mentalHealth: 25 },
      },
      {
        text: 'Ignorar e continuar',
        impact: { money: 0, reputation: 0, mentalHealth: -15 },
      },
      {
        text: 'Mudar estilo de vida',
        impact: { money: -500, reputation: 5, mentalHealth: 10 },
      },
    ],
  },
  {
    id: 'investimento_oportunidade',
    type: 'general',
    title: 'Oportunidade de Investimento!',
    description: 'Um amigo te passou uma "dica quente" de investimento.',
    choices: [
      {
        text: 'Investir pesado',
        impact: { money: 15000, reputation: 0, mentalHealth: 5 },
      },
      {
        text: 'Investir pouco',
        impact: { money: 3000, reputation: 0, mentalHealth: 0 },
      },
      {
        text: 'Não investir',
        impact: { money: 0, reputation: 0, mentalHealth: 0 },
      },
      {
        text: 'Pesquisar antes',
        impact: { money: 5000, reputation: 5, mentalHealth: 0 },
      },
    ],
  },
  {
    id: 'familia_pedido',
    type: 'general',
    title: 'Pedido da Família',
    description: 'Sua família precisa de ajuda financeira urgente.',
    choices: [
      {
        text: 'Ajudar com tudo',
        impact: { money: -10000, reputation: 15, mentalHealth: -5 },
      },
      {
        text: 'Ajudar parcialmente',
        impact: { money: -5000, reputation: 10, mentalHealth: 0 },
      },
      {
        text: 'Emprestar com prazo',
        impact: { money: -5000, reputation: 5, mentalHealth: 5 },
      },
      {
        text: 'Recusar ajuda',
        impact: { money: 0, reputation: -20, mentalHealth: -15 },
      },
    ],
  },
  {
    id: 'sorte_grande',
    type: 'general',
    title: 'Sorte Grande!',
    description: 'Você ganhou um prêmio inesperado! O que fazer com o dinheiro?',
    choices: [
      {
        text: 'Investir tudo',
        impact: { money: 20000, reputation: 5, mentalHealth: 5 },
      },
      {
        text: 'Gastar com luxo',
        impact: { money: -5000, reputation: 10, mentalHealth: 20 },
      },
      {
        text: 'Guardar na poupança',
        impact: { money: 15000, reputation: 0, mentalHealth: 5 },
      },
      {
        text: 'Doar parte',
        impact: { money: 5000, reputation: 20, mentalHealth: 15 },
      },
    ],
  },
];

export const ALL_EVENTS = [...ACADEMIC_EVENTS, ...ENTREPRENEUR_EVENTS, ...GENERAL_EVENTS];

// ==================== MISSION & LEVEL SYSTEM ====================

// Level configuration
export const LEVEL_CONFIG = {
  baseXP: 100,           // XP needed for level 1 -> 2
  xpMultiplier: 1.5,     // Each level requires 1.5x more XP
  baseReward: 500,       // Base money reward for leveling up
  rewardMultiplier: 1.3, // Each level gives 1.3x more reward
  maxLevel: 50,
};

// Calculate XP needed for a specific level
export function getXPForLevel(level: number): number {
  return Math.floor(LEVEL_CONFIG.baseXP * Math.pow(LEVEL_CONFIG.xpMultiplier, level - 1));
}

// Calculate reward for reaching a specific level
export function getLevelReward(level: number): number {
  return Math.floor(LEVEL_CONFIG.baseReward * Math.pow(LEVEL_CONFIG.rewardMultiplier, level - 1));
}

// All available missions
export const MISSIONS: Mission[] = [
  // Money Missions
  {
    id: 'money_10k',
    title: 'Primeiro 10K',
    description: 'Acumule R$ 10.000',
    type: 'money',
    target: 10000,
    reward: 1000,
    xpReward: 50,
    icon: '💰',
  },
  {
    id: 'money_50k',
    title: 'Meio Caminho',
    description: 'Acumule R$ 50.000',
    type: 'money',
    target: 50000,
    reward: 3000,
    xpReward: 100,
    icon: '💵',
  },
  {
    id: 'money_100k',
    title: 'Seis Dígitos',
    description: 'Acumule R$ 100.000',
    type: 'money',
    target: 100000,
    reward: 5000,
    xpReward: 150,
    icon: '🤑',
  },
  {
    id: 'money_500k',
    title: 'Meio Milhão',
    description: 'Acumule R$ 500.000',
    type: 'money',
    target: 500000,
    reward: 15000,
    xpReward: 300,
    icon: '💎',
  },
  {
    id: 'money_1m',
    title: 'Milionário',
    description: 'Acumule R$ 1.000.000',
    type: 'money',
    target: 1000000,
    reward: 50000,
    xpReward: 500,
    icon: '👑',
  },

  // Reputation Missions
  {
    id: 'rep_60',
    title: 'Boa Reputação',
    description: 'Alcance 60% de reputação',
    type: 'reputation',
    target: 60,
    reward: 1500,
    xpReward: 75,
    icon: '⭐',
  },
  {
    id: 'rep_80',
    title: 'Muito Respeitado',
    description: 'Alcance 80% de reputação',
    type: 'reputation',
    target: 80,
    reward: 3000,
    xpReward: 150,
    icon: '🌟',
  },
  {
    id: 'rep_95',
    title: 'Celebridade',
    description: 'Alcance 95% de reputação',
    type: 'reputation',
    target: 95,
    reward: 10000,
    xpReward: 300,
    icon: '✨',
  },

  // Business Missions
  {
    id: 'business_revenue_20k',
    title: 'Negócio Crescendo',
    description: 'Atinja R$ 20.000 de receita mensal',
    type: 'business',
    target: 20000,
    reward: 5000,
    xpReward: 100,
    icon: '📈',
  },
  {
    id: 'business_revenue_50k',
    title: 'Empresa Sólida',
    description: 'Atinja R$ 50.000 de receita mensal',
    type: 'business',
    target: 50000,
    reward: 15000,
    xpReward: 250,
    icon: '🏢',
  },
  {
    id: 'business_employees_5',
    title: 'Primeiro Time',
    description: 'Contrate 5 funcionários',
    type: 'business',
    target: 5,
    reward: 3000,
    xpReward: 100,
    icon: '👥',
  },

  // Academic Missions
  {
    id: 'academic_semester_4',
    title: 'Meio do Curso',
    description: 'Complete 4 semestres',
    type: 'academic',
    target: 4,
    reward: 2000,
    xpReward: 100,
    icon: '📚',
  },
  {
    id: 'academic_graduate',
    title: 'Formado!',
    description: 'Se forme na faculdade',
    type: 'academic',
    target: 1,
    reward: 20000,
    xpReward: 500,
    icon: '🎓',
  },

  // Lifestyle Missions
  {
    id: 'survive_12_months',
    title: 'Primeiro Ano',
    description: 'Sobreviva 12 meses',
    type: 'lifestyle',
    target: 12,
    reward: 2000,
    xpReward: 100,
    icon: '📅',
  },
  {
    id: 'survive_36_months',
    title: 'Três Anos',
    description: 'Sobreviva 36 meses',
    type: 'lifestyle',
    target: 36,
    reward: 5000,
    xpReward: 200,
    icon: '🗓️',
  },
  {
    id: 'survive_60_months',
    title: 'Cinco Anos',
    description: 'Sobreviva 60 meses',
    type: 'lifestyle',
    target: 60,
    reward: 10000,
    xpReward: 350,
    icon: '🏆',
  },
  {
    id: 'mental_health_90',
    title: 'Zen Master',
    description: 'Mantenha saúde mental acima de 90',
    type: 'lifestyle',
    target: 90,
    reward: 3000,
    xpReward: 150,
    icon: '🧘',
  },

  // Investment Missions
  {
    id: 'invest_savings_10k',
    title: 'Primeiro Investimento',
    description: 'Tenha R$ 10.000 na poupança',
    type: 'investment',
    target: 10000,
    reward: 1000,
    xpReward: 75,
    icon: '🏦',
  },
  {
    id: 'invest_total_50k',
    title: 'Investidor',
    description: 'Tenha R$ 50.000 investidos no total',
    type: 'investment',
    target: 50000,
    reward: 5000,
    xpReward: 200,
    icon: '📊',
  },
];

// Get initial missions (first 4 easier missions)
export function getInitialMissions(): Mission[] {
  return [
    MISSIONS.find(m => m.id === 'money_10k')!,
    MISSIONS.find(m => m.id === 'rep_60')!,
    MISSIONS.find(m => m.id === 'survive_12_months')!,
    MISSIONS.find(m => m.id === 'mental_health_90')!,
  ];
}

// Get next available mission of a type
export function getNextMission(completedIds: string[], type?: string): Mission | undefined {
  return MISSIONS.find(m => 
    !completedIds.includes(m.id) && 
    (type ? m.type === type : true)
  );
}

// ==================== PROPERTIES (HOUSES) ====================

export const AVAILABLE_PROPERTIES: Omit<Property, 'owned' | 'isCurrentHome'>[] = [
  {
    id: 'kitnet_centro',
    name: 'Kitnet Centro',
    type: 'apartment',
    price: 150000,
    monthlyExpense: 500,
    reputationBonus: 5,
    location: 'Centro',
    image: '🏢',
  },
  {
    id: 'apartamento_2q',
    name: 'Apartamento 2 Quartos',
    type: 'apartment',
    price: 350000,
    monthlyExpense: 1000,
    reputationBonus: 10,
    location: 'Zona Sul',
    image: '🏬',
  },
  {
    id: 'casa_bairro',
    name: 'Casa de Bairro',
    type: 'house',
    price: 500000,
    monthlyExpense: 1500,
    reputationBonus: 15,
    location: 'Bairro Nobre',
    image: '🏠',
  },
  {
    id: 'apartamento_luxo',
    name: 'Apartamento de Luxo',
    type: 'apartment',
    price: 1200000,
    monthlyExpense: 3000,
    reputationBonus: 25,
    location: 'Jardins',
    image: '🏙️',
  },
  {
    id: 'casa_condominio',
    name: 'Casa em Condomínio',
    type: 'house',
    price: 2000000,
    monthlyExpense: 5000,
    reputationBonus: 35,
    location: 'Alphaville',
    image: '🏡',
  },
  {
    id: 'mansao',
    name: 'Mansão',
    type: 'mansion',
    price: 5000000,
    monthlyExpense: 15000,
    reputationBonus: 50,
    location: 'Morumbi',
    image: '🏰',
  },
  {
    id: 'penthouse',
    name: 'Penthouse',
    type: 'penthouse',
    price: 8000000,
    monthlyExpense: 25000,
    reputationBonus: 60,
    location: 'Av. Paulista',
    image: '🌆',
  },
];

// ==================== VEHICLES (CARS) ====================

export const AVAILABLE_VEHICLES: Omit<Vehicle, 'owned' | 'isCurrentVehicle'>[] = [
  {
    id: 'moto_basica',
    name: 'Moto 150cc',
    type: 'popular',
    brand: 'Honda',
    price: 15000,
    monthlyExpense: 200,
    reputationBonus: 2,
    speedBonus: 5,
    image: '🏍️',
  },
  {
    id: 'carro_popular',
    name: 'Carro Popular',
    type: 'popular',
    brand: 'Fiat',
    price: 50000,
    monthlyExpense: 500,
    reputationBonus: 5,
    speedBonus: 10,
    image: '🚗',
  },
  {
    id: 'sedan_medio',
    name: 'Sedan Médio',
    type: 'sedan',
    brand: 'Toyota',
    price: 120000,
    monthlyExpense: 800,
    reputationBonus: 10,
    speedBonus: 15,
    image: '🚙',
  },
  {
    id: 'suv_medio',
    name: 'SUV Médio',
    type: 'suv',
    brand: 'Jeep',
    price: 200000,
    monthlyExpense: 1200,
    reputationBonus: 15,
    speedBonus: 12,
    image: '🚜',
  },
  {
    id: 'sedan_luxo',
    name: 'Sedan de Luxo',
    type: 'luxury',
    brand: 'BMW',
    price: 400000,
    monthlyExpense: 2500,
    reputationBonus: 25,
    speedBonus: 25,
    image: '🚘',
  },
  {
    id: 'suv_luxo',
    name: 'SUV de Luxo',
    type: 'luxury',
    brand: 'Porsche',
    price: 700000,
    monthlyExpense: 4000,
    reputationBonus: 35,
    speedBonus: 20,
    image: '🛻',
  },
  {
    id: 'esportivo',
    name: 'Esportivo',
    type: 'sports',
    brand: 'Ferrari',
    price: 1500000,
    monthlyExpense: 8000,
    reputationBonus: 50,
    speedBonus: 50,
    image: '🏎️',
  },
  {
    id: 'supercar',
    name: 'Supercar',
    type: 'supercar',
    brand: 'Lamborghini',
    price: 3000000,
    monthlyExpense: 15000,
    reputationBonus: 60,
    speedBonus: 60,
    image: '🚀',
  },
];

// ==================== MORE BUSINESS TYPES ====================

export const ALL_BUSINESS_TYPES = [
  ...BUSINESS_TYPES,
  {
    id: 'food_truck',
    name: 'Food Truck',
    icon: '🚚',
    initialInvestment: 40000,
    monthlyExpenses: 3000,
    revenueRange: [6000, 12000],
    risk: 'Médio',
    description: 'Mobilidade e baixo custo',
  },
  {
    id: 'loja_roupa',
    name: 'Loja de Roupas',
    icon: '👔',
    initialInvestment: 70000,
    monthlyExpenses: 6000,
    revenueRange: [10000, 25000],
    risk: 'Médio',
    description: 'Moda e tendências',
  },
  {
    id: 'barbearia',
    name: 'Barbearia',
    icon: '✂️',
    initialInvestment: 35000,
    monthlyExpenses: 4000,
    revenueRange: [8000, 18000],
    risk: 'Baixo',
    description: 'Clientes fiéis, receita estável',
  },
  {
    id: 'academia',
    name: 'Academia',
    icon: '💪',
    initialInvestment: 150000,
    monthlyExpenses: 12000,
    revenueRange: [20000, 40000],
    risk: 'Médio-Alto',
    description: 'Alto investimento, alta receita',
  },
];

// ==================== SKILLS SYSTEM ====================

export const INITIAL_SKILLS: Skill[] = [
  {
    id: 'charisma',
    name: 'Carisma',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '😊',
    description: 'Aumenta ganho de reputação',
  },
  {
    id: 'intelligence',
    name: 'Inteligência',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '🧠',
    description: 'Melhora notas e decisões',
  },
  {
    id: 'business_sense',
    name: 'Visão de Negócios',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '📊',
    description: 'Aumenta receita dos negócios',
  },
  {
    id: 'luck',
    name: 'Sorte',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '🍀',
    description: 'Melhora eventos aleatórios',
  },
  {
    id: 'negotiation',
    name: 'Negociação',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '🤝',
    description: 'Melhores preços em compras',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '📢',
    description: 'Atrai mais clientes',
  },
  {
    id: 'leadership',
    name: 'Liderança',
    level: 1,
    maxLevel: 10,
    xp: 0,
    xpToNext: 100,
    icon: '👑',
    description: 'Funcionários mais produtivos',
  },
];

// Calculate skill XP needed for level
export function getSkillXPForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.3, level - 1));
}

// ==================== BUSINESS UPGRADES ====================

export interface BusinessUpgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  revenueBoost: number; // percentage
  expenseBoost: number; // percentage
  requiredLevel: number;
  icon: string;
}

export const BUSINESS_UPGRADES: BusinessUpgrade[] = [
  {
    id: 'marketing_basico',
    name: 'Marketing Básico',
    description: 'Redes sociais e flyers',
    cost: 5000,
    revenueBoost: 10,
    expenseBoost: 5,
    requiredLevel: 1,
    icon: '📱',
  },
  {
    id: 'delivery',
    name: 'Sistema de Delivery',
    description: 'Entregas próprias',
    cost: 15000,
    revenueBoost: 20,
    expenseBoost: 10,
    requiredLevel: 2,
    icon: '🛵',
  },
  {
    id: 'reforma',
    name: 'Reforma do Local',
    description: 'Ambiente mais atraente',
    cost: 30000,
    revenueBoost: 15,
    expenseBoost: 5,
    requiredLevel: 3,
    icon: '🏗️',
  },
  {
    id: 'marketing_digital',
    name: 'Marketing Digital',
    description: 'Anúncios Google/Meta',
    cost: 10000,
    revenueBoost: 25,
    expenseBoost: 15,
    requiredLevel: 3,
    icon: '💻',
  },
  {
    id: 'franquia_prep',
    name: 'Preparação Franquia',
    description: 'Padronização para expansão',
    cost: 50000,
    revenueBoost: 0,
    expenseBoost: 0,
    requiredLevel: 5,
    icon: '📋',
  },
  {
    id: 'automacao',
    name: 'Automação',
    description: 'Sistemas automatizados',
    cost: 80000,
    revenueBoost: 30,
    expenseBoost: -10,
    requiredLevel: 4,
    icon: '🤖',
  },
];

// Get available upgrades for a business
export function getAvailableUpgrades(business: OwnedBusiness): BusinessUpgrade[] {
  return BUSINESS_UPGRADES.filter(
    upgrade => 
      !business.upgrades.includes(upgrade.id) && 
      business.level >= upgrade.requiredLevel
  );
}
