import { GameState, GameEvent, EndingType } from './game-types';
import { ACADEMIC_EVENTS, ENTREPRENEUR_EVENTS, GENERAL_EVENTS, ALL_EVENTS } from './game-constants';

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatAge(age: number): string {
  const years = Math.floor(age);
  const months = Math.round((age - years) * 12);
  return `${years} anos${months > 0 ? ` e ${months} meses` : ''}`;
}

export function generateRandomEvent(state: GameState): GameEvent | null {
  const availableEvents = getAvailableEvents(state);
  
  if (availableEvents.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * availableEvents.length);
  return availableEvents[randomIndex];
}

function getAvailableEvents(state: GameState): GameEvent[] {
  const events: GameEvent[] = [];
  
  // Add general events always
  events.push(...GENERAL_EVENTS);
  
  // Add route-specific events
  if (state.chosenRoute === 'academic' && state.academicData && !state.academicData.graduated) {
    events.push(...ACADEMIC_EVENTS);
  }
  
  if (state.chosenRoute === 'entrepreneur' && state.businessData) {
    events.push(...ENTREPRENEUR_EVENTS);
  }
  
  // Filter out recently used events
  const recentEvents = state.eventHistory.slice(-5);
  return events.filter(event => !recentEvents.includes(event.id));
}

export function calculateBusinessRevenue(
  baseRevenue: number,
  employees: number,
  suspicionLevel: number
): number {
  // More employees = more revenue (diminishing returns)
  const employeeMultiplier = 1 + (employees - 1) * 0.15;
  
  // High suspicion = reduced revenue (customers avoid)
  const suspicionPenalty = suspicionLevel > 50 ? 1 - (suspicionLevel - 50) / 100 : 1;
  
  // Random variance
  const variance = 0.8 + Math.random() * 0.4;
  
  return Math.floor(baseRevenue * employeeMultiplier * suspicionPenalty * variance);
}

export function calculateBusinessExpenses(
  baseExpenses: number,
  employees: number
): number {
  const employeeCost = 2000; // Average employee cost
  return baseExpenses + (employees - 1) * employeeCost;
}

export function calculateInvestmentReturns(investments: {
  savings: number;
  cdb: number;
  stocks: number;
}): number {
  const savingsReturn = investments.savings * 0.005; // 0.5% monthly
  const cdbReturn = investments.cdb * 0.008; // 0.8% monthly
  const stocksReturn = investments.stocks * (Math.random() * 0.2 - 0.05); // -5% to +15% monthly
  
  return Math.floor(savingsReturn + cdbReturn + stocksReturn);
}

export function checkInvestigation(suspicionLevel: number): boolean {
  if (suspicionLevel < 30) return false;
  if (suspicionLevel < 50) return Math.random() < 0.05;
  if (suspicionLevel < 70) return Math.random() < 0.15;
  return Math.random() < 0.3;
}

export function determineEnding(state: GameState): EndingType {
  const { stats, businessData, academicData, inPrison, timesArrested } = state;
  
  // Prison ending
  if (inPrison || timesArrested >= 2) {
    return 'prison';
  }
  
  // Burnout ending
  if (stats.mentalHealth <= 10) {
    return 'burnout';
  }
  
  // Bankruptcy ending
  if (stats.money < -100000) {
    return 'bankruptcy';
  }
  
  // Calculate total wealth
  const totalWealth = stats.money + 
    (state.investments.savings || 0) + 
    (state.investments.cdb || 0) + 
    (state.investments.stocks || 0);
  
  // Success endings
  if (totalWealth >= 2000000 && stats.reputation >= 70) {
    return 'success_business';
  }
  
  if (academicData?.graduated && totalWealth >= 500000 && stats.reputation >= 60) {
    return 'success_career';
  }
  
  // Balanced life
  if (totalWealth >= 200000 && stats.mentalHealth >= 60 && stats.reputation >= 50) {
    return 'balanced_life';
  }
  
  // Default to balanced if nothing else matches
  if (totalWealth >= 0) {
    return 'balanced_life';
  }
  
  return 'bankruptcy';
}

export function canPerformAction(
  state: GameState,
  action: string,
  cost: number = 0
): boolean {
  if (state.inPrison) return false;
  if (state.stats.money < cost) return false;
  if (state.gameEnded) return false;
  
  return true;
}
