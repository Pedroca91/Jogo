import { create } from 'zustand';
import {
  GameState,
  GameEvent,
  EventChoice,
  GamePhase,
  ChosenRoute,
  AcademicCourse,
  BusinessType,
  HousingType,
  EndingType,
  PlayerMission,
  LevelSystem,
  CharacterAppearance,
  Transaction,
  Property,
  Vehicle,
  OwnedBusiness,
  Skill,
  SkillType,
} from './game-types';
import { 
  GAME_CONFIG, 
  BUSINESS_TYPES, 
  HOUSING_OPTIONS, 
  ACADEMIC_COURSES,
  getXPForLevel,
  getLevelReward,
  getInitialMissions,
  getNextMission,
  MISSIONS,
  INITIAL_SKILLS,
  AVAILABLE_PROPERTIES,
  AVAILABLE_VEHICLES,
  ALL_BUSINESS_TYPES,
  BUSINESS_UPGRADES,
  getSkillXPForLevel,
} from './game-constants';

const initialLevelSystem: LevelSystem = {
  level: 1,
  currentXP: 0,
  xpToNextLevel: getXPForLevel(1),
  totalXP: 0,
};

const initialAppearance: CharacterAppearance = {
  hairStyle: 'curto',
  hairColor: 'preto',
  beardStyle: 'sem',
  clothingStyle: 'casual',
  skinTone: 3,
};

const initialState: GameState = {
  gamePhase: 'intro',
  chosenRoute: null,
  currentTurn: 0,
  gameEnded: false,
  endingType: null,

  playerName: 'João',
  characterAppearance: initialAppearance,
  transactionHistory: [],

  stats: {
    money: 0,
    reputation: 50,
    mentalHealth: 80,
    age: GAME_CONFIG.startingAge,
    charisma: 1,
    intelligence: 1,
    business_sense: 1,
    luck: 1,
  },

  skills: [...INITIAL_SKILLS],

  academicData: null,
  businessData: null,

  // Multiple businesses
  ownedBusinesses: [],

  // Properties
  ownedProperties: [],
  ownedVehicles: [],
  currentHome: null,
  currentVehicle: null,

  housing: null,
  housingCost: 0,
  relationship: {
    status: 'single',
    happiness: 50,
  },

  monthlyIncome: 0,
  monthlyExpenses: 0,
  debt: 0,
  investments: {
    savings: 0,
    cdb: 0,
    stocks: 0,
  },
  totalNetWorth: 0,

  currentEvent: null,
  eventHistory: [],

  achievements: [],

  inPrison: false,
  prisonTimeLeft: 0,
  timesArrested: 0,

  // Missions & Levels
  levelSystem: initialLevelSystem,
  activeMissions: [],
  completedMissionsCount: 0,
};

interface GameStore extends GameState {
  initializeGame: () => void;
  loadGame: (saveData: Partial<GameState>) => void;
  selectRoute: (route: ChosenRoute) => void;
  selectCourse: (course: AcademicCourse) => void;
  selectBusiness: (business: BusinessType) => void;
  selectHousing: (housing: HousingType) => void;
  processTurn: () => void;
  makeChoice: (choice: EventChoice) => void;
  setCurrentEvent: (event: GameEvent | null) => void;
  updateStats: (updates: Partial<GameState['stats']>) => void;
  addAchievement: (achievementKey: string) => void;
  endGame: (endingType: EndingType) => void;
  resetGame: () => void;
  // Mission & Level functions
  claimMissionReward: (missionId: string) => { leveledUp: boolean; newLevel: number; levelReward: number } | null;
  addXP: (amount: number) => { leveledUp: boolean; newLevel: number; levelReward: number };
  updateMissionProgress: () => void;
  // Character customization
  setPlayerName: (name: string) => void;
  setCharacterAppearance: (appearance: Partial<CharacterAppearance>) => void;
  // Transaction & Bank
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  invest: (type: 'savings' | 'cdb' | 'stocks', amount: number) => boolean;
  withdraw: (type: 'savings' | 'cdb' | 'stocks', amount: number) => boolean;
  // Properties & Vehicles
  buyProperty: (propertyId: string) => boolean;
  sellProperty: (propertyId: string) => boolean;
  setCurrentHome: (propertyId: string) => void;
  buyVehicle: (vehicleId: string) => boolean;
  sellVehicle: (vehicleId: string) => boolean;
  setCurrentVehicle: (vehicleId: string) => void;
  // Multiple Businesses
  openNewBusiness: (type: BusinessType, name: string) => boolean;
  upgradeBusiness: (businessId: string, upgradeId: string) => boolean;
  hirEmployee: (businessId: string) => boolean;
  // Skills
  addSkillXP: (skillId: SkillType, amount: number) => boolean;
  // Net Worth
  calculateNetWorth: () => number;
  // Debug/Test functions (temporary)
  addMoney: (amount: number) => void;
  addHealth: (amount: number) => void;
  addReputation: (amount: number) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  initializeGame: () => {
    // Initialize with starting missions
    const initialMissions: PlayerMission[] = getInitialMissions().map(mission => ({
      ...mission,
      progress: 0,
      completed: false,
      claimed: false,
    }));

    set({
      ...initialState,
      activeMissions: initialMissions,
      levelSystem: initialLevelSystem,
    });
  },

  loadGame: (saveData) => {
    set((state) => ({ ...state, ...saveData }));
  },

  selectRoute: (route) => {
    const state = get();
    
    if (route === 'academic') {
      set({
        chosenRoute: route,
        gamePhase: 'setup',
        stats: {
          ...initialState.stats,
          money: 5000,
        },
        monthlyIncome: GAME_CONFIG.academicAllowance,
        housing: 'apartment',
        housingCost: 0,
      });
    } else if (route === 'entrepreneur') {
      set({
        chosenRoute: route,
        gamePhase: 'setup',
        stats: {
          ...initialState.stats,
          money: GAME_CONFIG.entrepreneurStartingMoney,
        },
        monthlyIncome: 0,
      });
    }
  },

  selectCourse: (course) => {
    const courseData = ACADEMIC_COURSES.find((c) => c.id === course);
    if (!courseData) return;

    const state = get();
    // Add academic missions
    const academicMission = MISSIONS.find(m => m.id === 'academic_semester_4');
    const graduateMission = MISSIONS.find(m => m.id === 'academic_graduate');
    
    const newMissions = [...state.activeMissions];
    if (academicMission && !newMissions.find(m => m.id === academicMission.id)) {
      newMissions.push({ ...academicMission, progress: 0, completed: false, claimed: false });
    }
    if (graduateMission && !newMissions.find(m => m.id === graduateMission.id)) {
      newMissions.push({ ...graduateMission, progress: 0, completed: false, claimed: false });
    }

    set({
      academicData: {
        course,
        currentSemester: 1,
        totalSemesters: courseData.duration * 2,
        grades: [],
        averageGrade: 0,
        graduated: false,
      },
      gamePhase: 'playing',
      activeMissions: newMissions,
    });
  },

  selectBusiness: (business) => {
    const businessData = BUSINESS_TYPES.find((b) => b.id === business);
    if (!businessData) return;

    const state = get();
    const [minRevenue, maxRevenue] = businessData.revenueRange;
    const initialRevenue = Math.floor((minRevenue + maxRevenue) / 2);

    // Add business missions
    const businessMission = MISSIONS.find(m => m.id === 'business_revenue_20k');
    const employeeMission = MISSIONS.find(m => m.id === 'business_employees_5');
    
    const newMissions = [...state.activeMissions];
    if (businessMission && !newMissions.find(m => m.id === businessMission.id)) {
      newMissions.push({ ...businessMission, progress: 0, completed: false, claimed: false });
    }
    if (employeeMission && !newMissions.find(m => m.id === employeeMission.id)) {
      newMissions.push({ ...employeeMission, progress: 0, completed: false, claimed: false });
    }

    set({
      businessData: {
        type: business,
        monthlyRevenue: initialRevenue,
        monthlyExpenses: businessData.monthlyExpenses,
        employees: 1,
        suspicionLevel: 0,
      },
      stats: {
        ...state.stats,
        money: state.stats.money - businessData.initialInvestment,
      },
      monthlyIncome: initialRevenue,
      monthlyExpenses: businessData.monthlyExpenses,
      activeMissions: newMissions,
    });
  },

  selectHousing: (housing) => {
    const housingData = HOUSING_OPTIONS.find((h) => h.id === housing);
    if (!housingData) return;

    const state = get();
    set({
      housing,
      housingCost: housingData.cost,
      monthlyExpenses: (state.monthlyExpenses || 0) + housingData.cost,
      stats: {
        ...state.stats,
        reputation: Math.max(0, Math.min(100, state.stats.reputation + housingData.reputationImpact)),
      },
      gamePhase: 'playing',
    });
  },

  addXP: (amount: number) => {
    const state = get();
    let { level, currentXP, xpToNextLevel, totalXP } = state.levelSystem;
    
    currentXP += amount;
    totalXP += amount;
    let leveledUp = false;
    let levelReward = 0;

    // Check for level up
    while (currentXP >= xpToNextLevel && level < 50) {
      currentXP -= xpToNextLevel;
      level += 1;
      xpToNextLevel = getXPForLevel(level);
      leveledUp = true;
      levelReward += getLevelReward(level);
    }

    // If leveled up, add money reward
    if (leveledUp) {
      set({
        levelSystem: { level, currentXP, xpToNextLevel, totalXP },
        stats: {
          ...state.stats,
          money: state.stats.money + levelReward,
        },
      });
    } else {
      set({
        levelSystem: { level, currentXP, xpToNextLevel, totalXP },
      });
    }

    return { leveledUp, newLevel: level, levelReward };
  },

  updateMissionProgress: () => {
    const state = get();
    const updatedMissions = state.activeMissions.map(mission => {
      if (mission.claimed) return mission;

      let progress = 0;
      let completed = false;

      switch (mission.type) {
        case 'money':
          progress = state.stats.money;
          completed = progress >= mission.target;
          break;
        case 'reputation':
          progress = state.stats.reputation;
          completed = progress >= mission.target;
          break;
        case 'business':
          if (state.businessData) {
            if (mission.id.includes('revenue')) {
              progress = state.businessData.monthlyRevenue;
            } else if (mission.id.includes('employees')) {
              progress = state.businessData.employees;
            }
            completed = progress >= mission.target;
          }
          break;
        case 'academic':
          if (state.academicData) {
            if (mission.id.includes('semester')) {
              progress = state.academicData.currentSemester;
            } else if (mission.id.includes('graduate')) {
              progress = state.academicData.graduated ? 1 : 0;
            }
            completed = progress >= mission.target;
          }
          break;
        case 'lifestyle':
          if (mission.id.includes('survive')) {
            progress = state.currentTurn;
            completed = progress >= mission.target;
          } else if (mission.id.includes('mental_health')) {
            progress = state.stats.mentalHealth;
            completed = progress >= mission.target;
          }
          break;
        case 'investment':
          const totalInvestments = state.investments.savings + state.investments.cdb + state.investments.stocks;
          if (mission.id.includes('savings')) {
            progress = state.investments.savings;
          } else {
            progress = totalInvestments;
          }
          completed = progress >= mission.target;
          break;
      }

      return { ...mission, progress, completed };
    });

    set({ activeMissions: updatedMissions });
  },

  claimMissionReward: (missionId: string) => {
    const state = get();
    const missionIndex = state.activeMissions.findIndex(m => m.id === missionId);
    
    if (missionIndex === -1) return null;
    
    const mission = state.activeMissions[missionIndex];
    if (!mission.completed || mission.claimed) return null;

    // Mark as claimed
    const updatedMissions = [...state.activeMissions];
    updatedMissions[missionIndex] = { ...mission, claimed: true };

    // Add money reward
    const newMoney = state.stats.money + mission.reward;

    // Check for next mission of same type
    const completedIds = updatedMissions.filter(m => m.claimed).map(m => m.id);
    const nextMission = getNextMission(completedIds, mission.type);
    
    if (nextMission && !updatedMissions.find(m => m.id === nextMission.id)) {
      updatedMissions.push({
        ...nextMission,
        progress: 0,
        completed: false,
        claimed: false,
      });
    }

    set({
      activeMissions: updatedMissions,
      stats: { ...state.stats, money: newMoney },
      completedMissionsCount: state.completedMissionsCount + 1,
    });

    // Add XP and check for level up
    const result = get().addXP(mission.xpReward);
    return result;
  },

  processTurn: () => {
    const state = get();
    if (state.gameEnded || state.inPrison) return;

    // Calculate monthly finances
    let income = state.monthlyIncome;
    let expenses = state.monthlyExpenses + state.housingCost + 1200; // Base living cost

    if (state.chosenRoute === 'academic') {
      income = GAME_CONFIG.academicAllowance;
    }

    // Calculate income from all businesses
    if (state.ownedBusinesses.length > 0) {
      const businessSkill = state.skills.find(s => s.id === 'business_sense');
      const marketingSkill = state.skills.find(s => s.id === 'marketing');
      const leadershipSkill = state.skills.find(s => s.id === 'leadership');
      
      const skillBonus = (businessSkill?.level || 0) * 0.03 + 
                        (marketingSkill?.level || 0) * 0.02 +
                        (leadershipSkill?.level || 0) * 0.02;

      state.ownedBusinesses.forEach(business => {
        const variance = (Math.random() - 0.5) * 0.3;
        const businessIncome = Math.floor(business.monthlyRevenue * (1 + variance + skillBonus));
        income += businessIncome;
        expenses += business.monthlyExpenses;
      });
    } else if (state.chosenRoute === 'entrepreneur' && state.businessData) {
      // Legacy single business support
      const variance = (Math.random() - 0.5) * 0.3;
      income += Math.floor(state.businessData.monthlyRevenue * (1 + variance));
      expenses += state.businessData.monthlyExpenses;
    }

    // Add property expenses
    state.ownedProperties.forEach(property => {
      expenses += property.monthlyExpense;
    });

    // Add vehicle expenses
    state.ownedVehicles.forEach(vehicle => {
      expenses += vehicle.monthlyExpense;
    });

    // Apply COMPOUND investment returns - investments grow!
    const savingsReturn = Math.floor(state.investments.savings * 0.005); // 0.5% monthly
    const cdbReturn = Math.floor(state.investments.cdb * 0.01); // 1% monthly  
    const stocksReturn = Math.floor(state.investments.stocks * (Math.random() * 0.04 - 0.01)); // -1% to +3% monthly
    
    const newInvestments = {
      savings: state.investments.savings + savingsReturn,
      cdb: state.investments.cdb + cdbReturn,
      stocks: Math.max(0, state.investments.stocks + stocksReturn), // Prevent negative
    };

    const netIncome = income - expenses;
    const newMoney = state.stats.money + netIncome;
    const newAge = state.stats.age + 1 / 12;

    // Update academic progress
    let academicData = state.academicData;
    if (academicData && !academicData.graduated) {
      if ((state.currentTurn + 1) % 6 === 0) {
        const newSemester = academicData.currentSemester + 1;
        const graduated = newSemester > academicData.totalSemesters;
        academicData = {
          ...academicData,
          currentSemester: graduated ? academicData.totalSemesters : newSemester,
          graduated,
        };
      }
    }

    // Check for game end conditions
    let gameEnded = false;
    let endingType: EndingType | null = null;

    // Calculate total net worth for ending evaluation
    const totalNetWorth = newMoney + 
      state.investments.savings + state.investments.cdb + state.investments.stocks +
      state.ownedProperties.reduce((sum, p) => sum + p.price * 0.85, 0) +
      state.ownedVehicles.reduce((sum, v) => sum + v.price * 0.7, 0) +
      state.ownedBusinesses.reduce((sum, b) => sum + b.monthlyRevenue * 12, 0);

    if (newAge >= GAME_CONFIG.endingAge) {
      gameEnded = true;
      if (totalNetWorth >= 10000000) {
        endingType = 'millionaire'; // New millionaire ending
      } else if (totalNetWorth >= 2000000 && state.stats.reputation >= 70) {
        endingType = 'success_business';
      } else if (totalNetWorth >= 500000 && state.stats.reputation >= 60) {
        endingType = 'success_career';
      } else if (totalNetWorth >= 200000 && state.stats.mentalHealth >= 70) {
        endingType = 'balanced_life';
      } else if (newMoney < -100000) {
        endingType = 'bankruptcy';
      } else {
        endingType = 'balanced_life';
      }
    }

    if (state.stats.mentalHealth <= 0) {
      gameEnded = true;
      endingType = 'burnout';
    }

    if (newMoney < -200000) {
      gameEnded = true;
      endingType = 'bankruptcy';
    }

    set({
      currentTurn: state.currentTurn + 1,
      stats: {
        ...state.stats,
        money: newMoney,
        age: newAge,
        mentalHealth: Math.max(0, Math.min(100, state.stats.mentalHealth - 1)),
      },
      investments: newInvestments, // Investments now grow with compound interest!
      monthlyIncome: income,
      academicData,
      gameEnded,
      endingType,
    });

    // Update mission progress after turn
    get().updateMissionProgress();
  },

  makeChoice: (choice) => {
    const state = get();
    const { impact } = choice;

    set({
      stats: {
        ...state.stats,
        money: state.stats.money + impact.money,
        reputation: Math.max(0, Math.min(100, state.stats.reputation + impact.reputation)),
        mentalHealth: Math.max(0, Math.min(100, state.stats.mentalHealth + impact.mentalHealth)),
      },
      currentEvent: null,
    });

    // Update mission progress after choice
    get().updateMissionProgress();
  },

  setCurrentEvent: (event) => {
    set({ currentEvent: event });
  },

  updateStats: (updates) => {
    set((state) => ({
      stats: { ...state.stats, ...updates },
    }));
    get().updateMissionProgress();
  },

  addAchievement: (achievementKey) => {
    const state = get();
    if (!state.achievements.includes(achievementKey)) {
      set({ achievements: [...state.achievements, achievementKey] });
    }
  },

  endGame: (endingType) => {
    set({
      gameEnded: true,
      endingType,
      gamePhase: 'ended',
    });
  },

  resetGame: () => {
    const initialMissions: PlayerMission[] = getInitialMissions().map(mission => ({
      ...mission,
      progress: 0,
      completed: false,
      claimed: false,
    }));

    set({
      ...initialState,
      activeMissions: initialMissions,
      levelSystem: initialLevelSystem,
      characterAppearance: initialAppearance,
    });
  },

  // Character customization
  setPlayerName: (name: string) => {
    set({ playerName: name });
  },

  setCharacterAppearance: (appearance: Partial<CharacterAppearance>) => {
    const state = get();
    set({
      characterAppearance: { ...state.characterAppearance, ...appearance },
    });
  },

  // Transaction & Bank
  addTransaction: (transaction) => {
    const state = get();
    const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const currentMonth = (state.currentTurn % 12) + 1;
    const currentYear = 2024 + Math.floor(state.currentTurn / 12);
    
    const newTransaction: Transaction = {
      ...transaction,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: `${monthNames[currentMonth - 1]}/${currentYear}`,
    };

    set({
      transactionHistory: [newTransaction, ...state.transactionHistory].slice(0, 100), // Keep last 100
    });
  },

  invest: (type, amount) => {
    const state = get();
    if (state.stats.money < amount || amount <= 0) return false;

    const newInvestments = { ...state.investments };
    newInvestments[type] += amount;

    set({
      stats: { ...state.stats, money: state.stats.money - amount },
      investments: newInvestments,
    });

    get().addTransaction({
      type: 'investment',
      amount: -amount,
      description: `Investimento em ${type === 'savings' ? 'Poupança' : type === 'cdb' ? 'CDB' : 'Ações'}`,
      category: 'investimento',
    });

    get().updateMissionProgress();
    return true;
  },

  withdraw: (type, amount) => {
    const state = get();
    if (state.investments[type] < amount || amount <= 0) return false;

    const newInvestments = { ...state.investments };
    newInvestments[type] -= amount;

    // Apply withdrawal fee for CDB (early withdrawal penalty)
    let finalAmount = amount;
    if (type === 'cdb') {
      finalAmount = Math.floor(amount * 0.95); // 5% penalty
    }

    set({
      stats: { ...state.stats, money: state.stats.money + finalAmount },
      investments: newInvestments,
    });

    get().addTransaction({
      type: 'income',
      amount: finalAmount,
      description: `Resgate de ${type === 'savings' ? 'Poupança' : type === 'cdb' ? 'CDB' : 'Ações'}`,
      category: 'investimento',
    });

    get().updateMissionProgress();
    return true;
  },

  // Debug/Test functions (temporary)
  addMoney: (amount: number) => {
    const state = get();
    set({
      stats: { ...state.stats, money: state.stats.money + amount },
    });
    get().addTransaction({
      type: amount > 0 ? 'income' : 'expense',
      amount,
      description: 'Ajuste manual',
      category: 'debug',
    });
    get().updateMissionProgress();
  },

  addHealth: (amount: number) => {
    const state = get();
    set({
      stats: { 
        ...state.stats, 
        mentalHealth: Math.max(0, Math.min(100, state.stats.mentalHealth + amount)),
      },
    });
  },

  addReputation: (amount: number) => {
    const state = get();
    set({
      stats: { 
        ...state.stats, 
        reputation: Math.max(0, Math.min(100, state.stats.reputation + amount)),
      },
    });
    get().updateMissionProgress();
  },

  // Properties & Vehicles
  buyProperty: (propertyId: string) => {
    const state = get();
    const propertyData = AVAILABLE_PROPERTIES.find(p => p.id === propertyId);
    if (!propertyData) return false;
    if (state.stats.money < propertyData.price) return false;
    if (state.ownedProperties.find(p => p.id === propertyId)) return false;

    // Apply negotiation skill discount
    const negotiationSkill = state.skills.find(s => s.id === 'negotiation');
    const discount = negotiationSkill ? negotiationSkill.level * 0.02 : 0;
    const finalPrice = Math.floor(propertyData.price * (1 - discount));

    const newProperty: Property = {
      ...propertyData,
      owned: true,
      isCurrentHome: state.ownedProperties.length === 0,
    };

    set({
      stats: { ...state.stats, money: state.stats.money - finalPrice },
      ownedProperties: [...state.ownedProperties, newProperty],
      currentHome: state.ownedProperties.length === 0 ? propertyId : state.currentHome,
    });

    get().addTransaction({
      type: 'property',
      amount: -finalPrice,
      description: `Comprou ${propertyData.name}`,
      category: 'imóvel',
    });

    get().addSkillXP('negotiation', 30);
    get().updateMissionProgress();
    return true;
  },

  sellProperty: (propertyId: string) => {
    const state = get();
    const property = state.ownedProperties.find(p => p.id === propertyId);
    if (!property) return false;

    const sellPrice = Math.floor(property.price * 0.85); // 15% loss on sale

    const newOwnedProperties = state.ownedProperties.filter(p => p.id !== propertyId);
    let newCurrentHome = state.currentHome;
    if (state.currentHome === propertyId) {
      newCurrentHome = newOwnedProperties.length > 0 ? newOwnedProperties[0].id : null;
    }

    set({
      stats: { ...state.stats, money: state.stats.money + sellPrice },
      ownedProperties: newOwnedProperties,
      currentHome: newCurrentHome,
    });

    get().addTransaction({
      type: 'property',
      amount: sellPrice,
      description: `Vendeu ${property.name}`,
      category: 'imóvel',
    });

    return true;
  },

  setCurrentHome: (propertyId: string) => {
    const state = get();
    if (!state.ownedProperties.find(p => p.id === propertyId)) return;
    set({ currentHome: propertyId });
  },

  buyVehicle: (vehicleId: string) => {
    const state = get();
    const vehicleData = AVAILABLE_VEHICLES.find(v => v.id === vehicleId);
    if (!vehicleData) return false;
    if (state.stats.money < vehicleData.price) return false;
    if (state.ownedVehicles.find(v => v.id === vehicleId)) return false;

    // Apply negotiation skill discount
    const negotiationSkill = state.skills.find(s => s.id === 'negotiation');
    const discount = negotiationSkill ? negotiationSkill.level * 0.02 : 0;
    const finalPrice = Math.floor(vehicleData.price * (1 - discount));

    const newVehicle: Vehicle = {
      ...vehicleData,
      owned: true,
      isCurrentVehicle: state.ownedVehicles.length === 0,
    };

    set({
      stats: { ...state.stats, money: state.stats.money - finalPrice },
      ownedVehicles: [...state.ownedVehicles, newVehicle],
      currentVehicle: state.ownedVehicles.length === 0 ? vehicleId : state.currentVehicle,
    });

    get().addTransaction({
      type: 'property',
      amount: -finalPrice,
      description: `Comprou ${vehicleData.name} (${vehicleData.brand})`,
      category: 'veículo',
    });

    get().addSkillXP('negotiation', 20);
    get().updateMissionProgress();
    return true;
  },

  sellVehicle: (vehicleId: string) => {
    const state = get();
    const vehicle = state.ownedVehicles.find(v => v.id === vehicleId);
    if (!vehicle) return false;

    const sellPrice = Math.floor(vehicle.price * 0.7); // 30% loss on sale (cars depreciate faster)

    const newOwnedVehicles = state.ownedVehicles.filter(v => v.id !== vehicleId);
    let newCurrentVehicle = state.currentVehicle;
    if (state.currentVehicle === vehicleId) {
      newCurrentVehicle = newOwnedVehicles.length > 0 ? newOwnedVehicles[0].id : null;
    }

    set({
      stats: { ...state.stats, money: state.stats.money + sellPrice },
      ownedVehicles: newOwnedVehicles,
      currentVehicle: newCurrentVehicle,
    });

    get().addTransaction({
      type: 'property',
      amount: sellPrice,
      description: `Vendeu ${vehicle.name}`,
      category: 'veículo',
    });

    return true;
  },

  setCurrentVehicle: (vehicleId: string) => {
    const state = get();
    if (!state.ownedVehicles.find(v => v.id === vehicleId)) return;
    set({ currentVehicle: vehicleId });
  },

  // Multiple Businesses
  openNewBusiness: (type: BusinessType, name: string) => {
    const state = get();
    const businessData = ALL_BUSINESS_TYPES.find(b => b.id === type);
    if (!businessData) return false;
    if (state.stats.money < businessData.initialInvestment) return false;

    // Apply business sense skill bonus
    const businessSkill = state.skills.find(s => s.id === 'business_sense');
    const revenueBonus = businessSkill ? businessSkill.level * 0.05 : 0;
    const [minRev, maxRev] = businessData.revenueRange;
    const baseRevenue = Math.floor((minRev + maxRev) / 2 * (1 + revenueBonus));

    const newBusiness: OwnedBusiness = {
      id: `${type}_${Date.now()}`,
      type,
      name: name || businessData.name,
      monthlyRevenue: baseRevenue,
      monthlyExpenses: businessData.monthlyExpenses,
      employees: 1,
      level: 1,
      maxLevel: 10,
      suspicionLevel: 0,
      upgrades: [],
    };

    set({
      stats: { ...state.stats, money: state.stats.money - businessData.initialInvestment },
      ownedBusinesses: [...state.ownedBusinesses, newBusiness],
      // Set first business as main if none exists
      businessData: state.businessData || {
        type,
        monthlyRevenue: baseRevenue,
        monthlyExpenses: businessData.monthlyExpenses,
        employees: 1,
        suspicionLevel: 0,
      },
    });

    get().addTransaction({
      type: 'business',
      amount: -businessData.initialInvestment,
      description: `Abriu ${name || businessData.name}`,
      category: 'negócio',
    });

    get().addSkillXP('business_sense', 50);
    get().updateMissionProgress();
    return true;
  },

  upgradeBusiness: (businessId: string, upgradeId: string) => {
    const state = get();
    const businessIndex = state.ownedBusinesses.findIndex(b => b.id === businessId);
    if (businessIndex === -1) return false;

    const upgrade = BUSINESS_UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return false;
    if (state.stats.money < upgrade.cost) return false;

    const business = state.ownedBusinesses[businessIndex];
    if (business.upgrades.includes(upgradeId)) return false;
    if (business.level < upgrade.requiredLevel) return false;

    const updatedBusiness = {
      ...business,
      upgrades: [...business.upgrades, upgradeId],
      monthlyRevenue: Math.floor(business.monthlyRevenue * (1 + upgrade.revenueBoost / 100)),
      monthlyExpenses: Math.floor(business.monthlyExpenses * (1 + upgrade.expenseBoost / 100)),
      level: Math.min(business.level + 1, business.maxLevel),
    };

    const newBusinesses = [...state.ownedBusinesses];
    newBusinesses[businessIndex] = updatedBusiness;

    set({
      stats: { ...state.stats, money: state.stats.money - upgrade.cost },
      ownedBusinesses: newBusinesses,
    });

    get().addTransaction({
      type: 'business',
      amount: -upgrade.cost,
      description: `Upgrade: ${upgrade.name} em ${business.name}`,
      category: 'negócio',
    });

    get().addSkillXP('business_sense', 30);
    get().addSkillXP('marketing', 20);
    return true;
  },

  hirEmployee: (businessId: string) => {
    const state = get();
    const businessIndex = state.ownedBusinesses.findIndex(b => b.id === businessId);
    if (businessIndex === -1) return false;

    const business = state.ownedBusinesses[businessIndex];
    const hireCost = 2000 + (business.employees * 500);
    if (state.stats.money < hireCost) return false;

    // Leadership skill gives better employees
    const leadershipSkill = state.skills.find(s => s.id === 'leadership');
    const productivityBonus = leadershipSkill ? leadershipSkill.level * 0.03 : 0;
    const revenueIncrease = Math.floor(business.monthlyRevenue * (0.1 + productivityBonus));

    const updatedBusiness = {
      ...business,
      employees: business.employees + 1,
      monthlyRevenue: business.monthlyRevenue + revenueIncrease,
      monthlyExpenses: business.monthlyExpenses + 2500, // Salary
    };

    const newBusinesses = [...state.ownedBusinesses];
    newBusinesses[businessIndex] = updatedBusiness;

    set({
      stats: { ...state.stats, money: state.stats.money - hireCost },
      ownedBusinesses: newBusinesses,
    });

    get().addTransaction({
      type: 'expense',
      amount: -hireCost,
      description: `Contratação em ${business.name}`,
      category: 'negócio',
    });

    get().addSkillXP('leadership', 25);
    get().updateMissionProgress();
    return true;
  },

  // Skills
  addSkillXP: (skillId: SkillType, amount: number) => {
    const state = get();
    const skillIndex = state.skills.findIndex(s => s.id === skillId);
    if (skillIndex === -1) return false;

    const skill = state.skills[skillIndex];
    if (skill.level >= skill.maxLevel) return false;

    let newXP = skill.xp + amount;
    let newLevel = skill.level;
    let xpToNext = skill.xpToNext;

    while (newXP >= xpToNext && newLevel < skill.maxLevel) {
      newXP -= xpToNext;
      newLevel += 1;
      xpToNext = getSkillXPForLevel(newLevel);
    }

    const updatedSkill = {
      ...skill,
      xp: newXP,
      level: newLevel,
      xpToNext,
    };

    const newSkills = [...state.skills];
    newSkills[skillIndex] = updatedSkill;

    set({ skills: newSkills });
    return true;
  },

  // Net Worth - PURE FUNCTION, no side effects!
  calculateNetWorth: () => {
    const state = get();
    let netWorth = state.stats.money;
    
    // Add investments
    netWorth += state.investments.savings;
    netWorth += state.investments.cdb;
    netWorth += state.investments.stocks;
    
    // Add property values
    state.ownedProperties.forEach(p => {
      netWorth += p.price * 0.85; // Properties at 85% value
    });
    
    // Add vehicle values
    state.ownedVehicles.forEach(v => {
      netWorth += v.price * 0.7; // Vehicles at 70% value
    });
    
    // Add business values (rough estimate)
    state.ownedBusinesses.forEach(b => {
      netWorth += b.monthlyRevenue * 12 * (b.level / 2);
    });
    
    // Subtract debt
    netWorth -= state.debt;
    
    // Do NOT call set() here - it causes infinite loops!
    return netWorth;
  },
}));
