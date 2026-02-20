'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { CharacterAvatar } from './character-avatar';

interface CharacterDisplayProps {
  scenario?: 'apartment' | 'university' | 'hamburger' | 'startup' | 'default' | 'city';
  size?: 'small' | 'medium' | 'large';
}

const scenarioImages = {
  apartment: '/images/cenario_apartamento.jpg',
  university: '/images/cenario_universidade.jpg',
  hamburger: '/images/cenario_hamburgueria.jpg',
  startup: '/images/cenario_startup.jpg',
  city: '/images/cenario_cidade.jpg',
  default: '/images/cenario_apartamento.jpg',
};

const scenarioColors = {
  apartment: 'from-amber-400 to-orange-300',
  university: 'from-blue-400 to-cyan-300',
  hamburger: 'from-orange-400 to-yellow-300',
  startup: 'from-purple-400 to-pink-300',
  city: 'from-sky-400 to-emerald-300',
  default: 'from-sky-400 to-sky-200',
};

export function CharacterDisplay({ scenario, size = 'large' }: CharacterDisplayProps) {
  const { chosenRoute, stats, businessData, characterAppearance, playerName } = useGameStore();

  // Determine scenario based on game state
  const getScenario = (): 'apartment' | 'university' | 'hamburger' | 'startup' | 'city' | 'default' => {
    if (scenario) return scenario;
    
    if (chosenRoute === 'academic') return 'university';
    if (businessData?.type === 'hamburgueria') return 'hamburger';
    if (businessData?.type === 'startup') return 'startup';
    if (stats.money > 300000) return 'apartment';
    return 'city';
  };

  const currentScenario = getScenario();
  const bgImage = scenarioImages[currentScenario];

  return (
    <div className="relative w-full h-[420px] overflow-hidden rounded-2xl shadow-2xl">
      {/* Background Scenario */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt="Cenário"
          fill
          className="object-cover"
          priority
          onError={(e) => {
            // Fallback to gradient if image fails
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {/* Gradient fallback and overlay */}
        <div className={`absolute inset-0 bg-gradient-to-b ${scenarioColors[currentScenario]} opacity-60`} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-4 left-4 flex items-center gap-2">
        {chosenRoute === 'academic' && (
          <span className="bg-blue-500/80 backdrop-blur px-3 py-1 rounded-full text-white text-sm font-medium flex items-center gap-1">
            📚 Universitário
          </span>
        )}
        {chosenRoute === 'entrepreneur' && (
          <span className="bg-orange-500/80 backdrop-blur px-3 py-1 rounded-full text-white text-sm font-medium flex items-center gap-1">
            💼 Empreendedor
          </span>
        )}
      </div>

      {/* Character Avatar */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <CharacterAvatar 
          appearance={characterAppearance} 
          size={size}
          animated={true}
        />
      </div>

      {/* Player Name Badge */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2"
      >
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <span className="font-bold text-slate-800">{playerName || 'Jogador'}</span>
        </div>
      </motion.div>

      {/* Business/Academic indicator */}
      {businessData?.type && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-xl p-3 shadow-xl"
        >
          <span className="text-2xl">
            {businessData.type === 'hamburgueria' && '🍔'}
            {businessData.type === 'ecommerce' && '🛒'}
            {businessData.type === 'startup' && '💻'}
            {businessData.type === 'franquia' && '🏪'}
          </span>
        </motion.div>
      )}
    </div>
  );
}
