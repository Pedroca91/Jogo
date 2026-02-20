'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useGameStore } from '@/lib/game-store';
import { GameHUD } from '@/components/game/game-hud';
import { CharacterDisplay } from '@/components/game/character-display';
import { ActionButtons } from '@/components/game/action-buttons';
import { EventModal } from '@/components/game/event-modal';
import { generateRandomEvent, formatMoney } from '@/lib/game-utils';
import { ACADEMIC_COURSES, BUSINESS_TYPES, HOUSING_OPTIONS } from '@/lib/game-constants';
import { EventChoice, BusinessType, AcademicCourse, HousingType } from '@/lib/game-types';
import { ChevronRight, GraduationCap, Briefcase, Home } from 'lucide-react';

// Course Selection Screen
function CourseSelection({ onSelect }: { onSelect: (course: AcademicCourse) => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-slate-900 pt-32 pb-8 px-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
          <GraduationCap className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">Escolha seu Curso</h1>
        <p className="text-blue-200 mt-2">Seu pai vai pagar a faculdade inteira!</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
        {ACADEMIC_COURSES.map((course, index) => (
          <motion.button
            key={course.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(course.id as AcademicCourse)}
            className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-4 text-left shadow-lg border-b-4 border-blue-700 active:border-b-0"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-400/30 rounded-xl flex items-center justify-center">
                <span className="text-3xl">{course.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg">{course.name}</h3>
                <p className="text-blue-200 text-sm">{course.duration} anos • {course.description}</p>
              </div>
              <ChevronRight className="w-6 h-6 text-white" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Business Selection Screen
function BusinessSelection({ onSelect }: { onSelect: (business: BusinessType) => void }) {
  const businessImages: Record<string, string> = {
    hamburgueria: '/images/cenario_hamburgueria.jpg',
    ecommerce: '/images/icone_dinheiro.jpg',
    startup: '/images/cenario_startup.jpg',
    franquia: '/images/cenario_apartamento.jpg',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-slate-900 pt-32 pb-8 px-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">Escolha seu Negócio</h1>
        <p className="text-green-200 mt-2">Você tem R$ 100.000 para investir!</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {BUSINESS_TYPES.map((business, index) => (
          <motion.button
            key={business.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(business.id as BusinessType)}
            className="bg-gradient-to-b from-green-600 to-green-700 rounded-xl overflow-hidden shadow-lg border-b-4 border-green-800 active:border-b-0"
          >
            <div className="relative w-full aspect-video">
              <Image
                src={businessImages[business.id] || '/images/cenario_startup.jpg'}
                alt={business.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-2xl">{business.icon}</span>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-white font-bold text-sm">{business.name}</h3>
              <p className="text-green-200 text-xs">Investimento: {formatMoney(business.initialInvestment)}</p>
              <p className="text-green-300 text-xs">Risco: {business.risk}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Housing Selection Screen
function HousingSelection({ onSelect }: { onSelect: (housing: HousingType) => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-slate-900 pt-32 pb-8 px-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500 rounded-full mb-4">
          <Home className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">Onde você vai morar?</h1>
        <p className="text-purple-200 mt-2">Escolha sua moradia inicial</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
        {HOUSING_OPTIONS.map((housing, index) => (
          <motion.button
            key={housing.id}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(housing.id as HousingType)}
            className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl p-4 text-left shadow-lg border-b-4 border-purple-700 active:border-b-0"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-400/30 rounded-xl flex items-center justify-center">
                <span className="text-3xl">{housing.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg">{housing.name}</h3>
                <p className="text-purple-200 text-sm">
                  {housing.cost > 0 ? `${formatMoney(housing.cost)}/mês` : 'Grátis'}
                  {housing.reputationImpact !== 0 && (
                    <span className={housing.reputationImpact > 0 ? 'text-green-300' : 'text-red-300'}>
                      {' '}• {housing.reputationImpact > 0 ? '+' : ''}{housing.reputationImpact} reputação
                    </span>
                  )}
                </p>
              </div>
              <ChevronRight className="w-6 h-6 text-white" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Main Game Screen
function MainGameScreen({ onNextTurn, onAction }: { onNextTurn: () => void; onAction: (action: string) => void }) {
  const { stats, currentTurn, chosenRoute, businessData, academicData } = useGameStore();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-900 pt-28">
      {/* Character Display */}
      <CharacterDisplay />

      {/* Action Buttons on the side */}
      <ActionButtons onAction={onAction} />

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent pb-4 pt-8 px-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNextTurn}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 rounded-xl shadow-lg border-b-4 border-orange-700 active:border-b-0 text-lg"
        >
          ⏩ Avançar 1 Mês
        </motion.button>

        {/* Quick Stats */}
        <div className="flex items-center justify-around mt-3 text-xs">
          <div className="text-center">
            <span className="text-gray-400">Turno</span>
            <p className="text-white font-bold">{currentTurn}</p>
          </div>
          <div className="text-center">
            <span className="text-gray-400">Patrimônio</span>
            <p className="text-green-400 font-bold">{formatMoney(stats.money)}</p>
          </div>
          <div className="text-center">
            <span className="text-gray-400">Idade</span>
            <p className="text-white font-bold">{Math.floor(stats.age)} anos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GamePage() {
  const router = useRouter();
  const {
    gamePhase,
    chosenRoute,
    currentEvent,
    gameEnded,
    selectCourse,
    selectBusiness,
    selectHousing,
    processTurn,
    makeChoice,
    setCurrentEvent,
    academicData,
    businessData,
    housing,
  } = useGameStore();

  const [setupComplete, setSetupComplete] = useState(false);
  const [needsHousing, setNeedsHousing] = useState(false);

  // Redirect if no route chosen
  useEffect(() => {
    if (!chosenRoute) {
      router.push('/');
    }
  }, [chosenRoute, router]);

  // Check if game ended
  useEffect(() => {
    if (gameEnded) {
      router.push('/ending');
    }
  }, [gameEnded, router]);

  // Check setup completion
  useEffect(() => {
    if (chosenRoute === 'academic' && academicData?.course) {
      setSetupComplete(true);
    } else if (chosenRoute === 'entrepreneur' && businessData?.type && housing) {
      setSetupComplete(true);
    }
  }, [chosenRoute, academicData, businessData, housing]);

  const handleCourseSelect = (course: AcademicCourse) => {
    selectCourse(course);
    setSetupComplete(true);
  };

  const handleBusinessSelect = (business: BusinessType) => {
    selectBusiness(business);
    setNeedsHousing(true);
  };

  const handleHousingSelect = (housingType: HousingType) => {
    selectHousing(housingType);
    setNeedsHousing(false);
    setSetupComplete(true);
  };

  const handleNextTurn = () => {
    processTurn();
    
    // Generate random event (70% chance)
    if (Math.random() < 0.7) {
      const state = useGameStore.getState();
      const event = generateRandomEvent(state);
      if (event) {
        setCurrentEvent(event);
      }
    }
  };

  const handleEventChoice = (choice: EventChoice) => {
    makeChoice(choice);
    setCurrentEvent(null);
  };

  const handleAction = (action: string) => {
    // Quick actions from sidebar
    const state = useGameStore.getState();
    const event = generateRandomEvent(state);
    if (event) {
      setCurrentEvent(event);
    }
  };

  if (!chosenRoute) return null;

  // Setup Screens
  if (!setupComplete) {
    if (chosenRoute === 'academic' && !academicData?.course) {
      return (
        <>
          <GameHUD />
          <CourseSelection onSelect={handleCourseSelect} />
        </>
      );
    }

    if (chosenRoute === 'entrepreneur') {
      if (!businessData?.type) {
        return (
          <>
            <GameHUD />
            <BusinessSelection onSelect={handleBusinessSelect} />
          </>
        );
      }

      if (needsHousing || !housing) {
        return (
          <>
            <GameHUD />
            <HousingSelection onSelect={handleHousingSelect} />
          </>
        );
      }
    }
  }

  return (
    <>
      <GameHUD />
      
      {/* Event Modal */}
      {currentEvent && (
        <EventModal event={currentEvent} onChoice={handleEventChoice} />
      )}

      {/* Main Game */}
      {!currentEvent && (
        <MainGameScreen onNextTurn={handleNextTurn} onAction={handleAction} />
      )}
    </>
  );
}
