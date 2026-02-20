export type GamePhase = 'intro' | 'setup' | 'playing' | 'ended';

export type ChosenRoute = 'academic' | 'entrepreneur' | null;

// Character Customization
export type HairStyle = 'curto' | 'medio' | 'longo' | 'careca';
export type HairColor = 'preto' | 'castanho' | 'loiro' | 'ruivo' | 'grisalho';
export type BeardStyle = 'sem' | 'cavanhaque' | 'barba_curta' | 'barba_longa';
export type ClothingStyle = 'casual' | 'formal' | 'esportivo' | 'social';

export interface CharacterAppearance {
  hairStyle: HairStyle;
  hairColor: HairColor;
  beardStyle: BeardStyle;
  clothingStyle: ClothingStyle;
  skinTone: number; // 1-5
}

// Transaction History
export type TransactionType = 'income' | 'expense' | 'investment' | 'reward' | 'property' | 'business';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string; // Month/Year
  category: string;
}

export type AcademicCourse = 'engenharia' | 'administracao' | 'direito' | 'medicina';

export type BusinessType = 'hamburgueria' | 'ecommerce' | 'startup' | 'franquia' | 'food_truck' | 'loja_roupa' | 'barbearia' | 'academia';

export type HousingType = 'parents' | 'republic' | 'apartment';

export type EventType = 'academic' | 'entrepreneur' | 'general' | 'relationship' | 'financial';

export type EndingType = 
  | 'success_business' 
  | 'success_career' 
  | 'balanced_life' 
  | 'bankruptcy' 
  | 'prison' 
  | 'burnout'
  | 'millionaire';

export interface PlayerStats {
  money: number;
  reputation: number;
  mentalHealth: number;
  age: number;
  charisma: number;
  intelligence: number;
  business_sense: number;
  luck: number;
}

// Skills System
export type SkillType = 'charisma' | 'intelligence' | 'business_sense' | 'luck' | 'negotiation' | 'marketing' | 'leadership';

export interface Skill {
  id: SkillType;
  name: string;
  level: number;
  maxLevel: number;
  xp: number;
  xpToNext: number;
  icon: string;
  description: string;
}

// Property System
export type PropertyType = 'house' | 'apartment' | 'mansion' | 'penthouse';
export type VehicleType = 'popular' | 'sedan' | 'suv' | 'luxury' | 'sports' | 'supercar';

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  price: number;
  monthlyExpense: number;
  reputationBonus: number;
  location: string;
  image: string;
  owned: boolean;
  isCurrentHome: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  brand: string;
  price: number;
  monthlyExpense: number;
  reputationBonus: number;
  speedBonus: number;
  image: string;
  owned: boolean;
  isCurrentVehicle: boolean;
}

// Multiple Businesses
export interface OwnedBusiness {
  id: string;
  type: BusinessType;
  name: string;
  monthlyRevenue: number;
  monthlyExpenses: number;
  employees: number;
  level: number;
  maxLevel: number;
  suspicionLevel: number;
  upgrades: string[];
}

export interface EventChoice {
  text: string;
  impact: {
    money: number;
    reputation: number;
    mentalHealth: number;
  };
}

export interface GameEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  choices: EventChoice[];
}

export interface Achievement {
  id: string;
  key: string;
  name: string;
  description: string;
  unlockedAt?: Date;
}

export type MissionType = 'money' | 'reputation' | 'business' | 'academic' | 'lifestyle' | 'investment';

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: MissionType;
  target: number;
  reward: number;
  xpReward: number;
  icon: string;
}

export interface PlayerMission extends Mission {
  progress: number;
  completed: boolean;
  claimed: boolean;
}

export interface LevelSystem {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  totalXP: number;
}

export interface BusinessData {
  type: BusinessType;
  monthlyRevenue: number;
  monthlyExpenses: number;
  employees: number;
  suspicionLevel: number;
}

export interface AcademicData {
  course: AcademicCourse;
  currentSemester: number;
  totalSemesters: number;
  grades: number[];
  averageGrade: number;
  graduated: boolean;
}

export interface Relationship {
  status: 'single' | 'dating' | 'married' | 'divorced';
  partnerName?: string;
  happiness: number;
}

export interface Investments {
  savings: number;
  cdb: number;
  stocks: number;
}

export interface GameState {
  // Core
  gamePhase: GamePhase;
  chosenRoute: ChosenRoute;
  currentTurn: number;
  gameEnded: boolean;
  endingType: EndingType | null;

  // Player
  playerName: string;
  characterAppearance: CharacterAppearance;
  stats: PlayerStats;
  
  // Skills
  skills: Skill[];
  
  // Transaction History
  transactionHistory: Transaction[];
  
  // Route specific
  academicData: AcademicData | null;
  businessData: BusinessData | null;
  
  // Multiple Businesses
  ownedBusinesses: OwnedBusiness[];
  
  // Properties
  ownedProperties: Property[];
  ownedVehicles: Vehicle[];
  currentHome: string | null; // property id
  currentVehicle: string | null; // vehicle id
  
  // Life
  housing: HousingType | null;
  housingCost: number;
  relationship: Relationship;
  
  // Financial
  monthlyIncome: number;
  monthlyExpenses: number;
  debt: number;
  investments: Investments;
  totalNetWorth: number;
  
  // Events
  currentEvent: GameEvent | null;
  eventHistory: string[];
  
  // Achievements
  achievements: string[];
  
  // Legal
  inPrison: boolean;
  prisonTimeLeft: number;
  timesArrested: number;

  // Missions & Levels
  levelSystem: LevelSystem;
  activeMissions: PlayerMission[];
  completedMissionsCount: number;
}
