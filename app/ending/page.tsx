'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useGameStore } from '@/lib/game-store';
import { determineEnding, formatMoney } from '@/lib/game-utils';
import { EndingType } from '@/lib/game-types';
import { Trophy, TrendingDown, AlertTriangle, Heart, Briefcase, Home, RotateCcw } from 'lucide-react';

const ENDING_DATA: Record<EndingType, {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  characterImage: string;
}> = {
  success_business: {
    title: '🌟 Sucesso Empresarial!',
    description: 'Você construiu um império! De um jovem de 18 anos a um empresário milionário. Seu pai teria orgulho!',
    icon: <Trophy className="w-16 h-16 text-yellow-400" />,
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'from-yellow-900 to-orange-900',
    characterImage: '/images/protagonista_empresario.png',
  },
  success_career: {
    title: '🎓 Carreira de Sucesso!',
    description: 'Você se formou e construiu uma carreira sólida. Estabilidade financeira e respeito profissional!',
    icon: <Briefcase className="w-16 h-16 text-blue-400" />,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-900 to-cyan-900',
    characterImage: '/images/protagonista_empresario.png',
  },
  balanced_life: {
    title: '⚖️ Vida Equilibrada',
    description: 'Você encontrou o equilíbrio entre trabalho, dinheiro e felicidade. Não é milionário, mas é feliz!',
    icon: <Heart className="w-16 h-16 text-pink-400" />,
    color: 'from-pink-500 to-purple-500',
    bgColor: 'from-pink-900 to-purple-900',
    characterImage: '/images/protagonista_casual.jpg',
  },
  bankruptcy: {
    title: '📉 Falência...',
    description: 'As dívidas foram demais. Você perdeu tudo e terá que recomeçar do zero. A vida é dura...',
    icon: <TrendingDown className="w-16 h-16 text-red-400" />,
    color: 'from-red-500 to-red-700',
    bgColor: 'from-red-900 to-gray-900',
    characterImage: '/images/protagonista_mendigo.png',
  },
  prison: {
    title: '⛓️ Preso!',
    description: 'Suas escolhas ilícitas finalmente te alcançaram. Anos atrás das grades te esperam...',
    icon: <AlertTriangle className="w-16 h-16 text-orange-400" />,
    color: 'from-gray-500 to-gray-700',
    bgColor: 'from-gray-900 to-black',
    characterImage: '/images/protagonista_mendigo.png',
  },
  burnout: {
    title: '😭 Burnout Total',
    description: 'Você se esgotou completamente. A saúde mental não é brincadeira. Cuide-se!',
    icon: <AlertTriangle className="w-16 h-16 text-purple-400" />,
    color: 'from-purple-500 to-gray-500',
    bgColor: 'from-purple-900 to-gray-900',
    characterImage: '/images/protagonista_mendigo.png',
  },
  millionaire: {
    title: '👑 MILIONÁRIO!',
    description: 'INCRÍVEL! Você alcançou o topo! Patrimônio acima de R$ 10 milhões, múltiplos negócios, propriedades e veículos de luxo. O sonho virou realidade!',
    icon: <Trophy className="w-16 h-16 text-amber-400" />,
    color: 'from-amber-400 to-yellow-600',
    bgColor: 'from-amber-900 to-yellow-900',
    characterImage: '/images/protagonista_empresario.png',
  },
};

export default function EndingPage() {
  const router = useRouter();
  const state = useGameStore();
  const { stats, endingType, currentTurn, investments, achievements, resetGame, levelSystem, completedMissionsCount } = state;

  // Determine ending if not set
  const finalEnding = endingType || determineEnding(state);
  const endingInfo = ENDING_DATA[finalEnding];

  const handlePlayAgain = () => {
    resetGame();
    router.push('/');
  };

  // Calculate total wealth
  const totalWealth = stats.money + 
    (investments?.savings || 0) + 
    (investments?.cdb || 0) + 
    (investments?.stocks || 0);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${endingInfo.bgColor} relative overflow-hidden`}>
      {/* Background */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src={endingInfo.characterImage}
          alt="Background"
          fill
          className="object-cover blur-xl"
        />
      </div>

      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1 }}
          className="mb-4"
        >
          {endingInfo.icon}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r ${endingInfo.color} text-transparent bg-clip-text`}
        >
          {endingInfo.title}
        </motion.h1>

        {/* Character */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative w-48 h-64 mb-4"
        >
          <Image
            src={endingInfo.characterImage}
            alt="Personagem"
            fill
            className="object-contain"
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-gray-300 text-center max-w-md mb-6"
        >
          {endingInfo.description}
        </motion.p>

        {/* Stats Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 w-full max-w-md border border-slate-700"
        >
          <h2 className="text-white font-bold text-lg mb-4 text-center">Suas Estatísticas Finais</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Idade Final</p>
              <p className="text-white font-bold text-lg">{Math.floor(stats.age)} anos</p>
            </div>
            
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Patrimônio Total</p>
              <p className={`font-bold text-lg ${totalWealth >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatMoney(totalWealth)}
              </p>
            </div>
            
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Reputação</p>
              <p className="text-yellow-400 font-bold text-lg">{stats.reputation}%</p>
            </div>
            
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Saúde Mental</p>
              <p className="text-pink-400 font-bold text-lg">{stats.mentalHealth}%</p>
            </div>
            
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Nível Final</p>
              <p className="text-orange-400 font-bold text-lg">{levelSystem?.level || 1}</p>
            </div>
            
            <div className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-gray-400 text-xs">Missões Completas</p>
              <p className="text-purple-400 font-bold text-lg">{completedMissionsCount || 0}</p>
            </div>
          </div>
        </motion.div>

        {/* Play Again Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlayAgain}
          className={`mt-6 bg-gradient-to-r ${endingInfo.color} text-white font-bold py-4 px-8 rounded-xl shadow-lg border-b-4 border-black/20 active:border-b-0 flex items-center gap-2`}
        >
          <RotateCcw className="w-5 h-5" />
          Jogar Novamente
        </motion.button>
      </div>
    </div>
  );
}
