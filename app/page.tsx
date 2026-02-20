'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useGameStore } from '@/lib/game-store';
import { INTRO_TEXT } from '@/lib/game-constants';
import { GraduationCap, Briefcase, ChevronRight, Sparkles, User } from 'lucide-react';
import { CharacterEditor } from '@/components/game/character-editor';

type GameStage = 'intro' | 'character' | 'route';

export default function HomePage() {
  const router = useRouter();
  const { initializeGame, selectRoute, playerName } = useGameStore();
  const [stage, setStage] = useState<GameStage>('intro');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    initializeGame();
  }, [initializeGame]);

  const handleRouteSelect = (route: 'academic' | 'entrepreneur') => {
    selectRoute(route);
    router.push('/game');
  };

  const handleCharacterComplete = () => {
    setStage('route');
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/cenario_apartamento.jpg"
          alt="Background"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900" />
      </div>

      {/* Character Editor Modal */}
      <CharacterEditor 
        isOpen={stage === 'character'} 
        onClose={() => setStage('intro')}
        isInitialSetup={true}
        onComplete={handleCharacterComplete}
      />

      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          /* Intro Screen */
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8"
          >
            {/* Title */}
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                  Simulação de Vida
                </span>
              </h1>
              <p className="text-gray-400 text-lg">Escolha Seu Destino</p>
            </motion.div>

            {/* Character */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative w-48 h-64 mb-6"
            >
              <Image
                src="/images/protagonista_casual.jpg"
                alt="Personagem"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Intro Text */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto border border-slate-700"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <h2 className="text-white font-bold text-lg">Seu 18º Aniversário</h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {INTRO_TEXT}
              </p>
            </motion.div>

            {/* Continue Button */}
            <motion.button
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStage('character')}
              className="mt-8 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-12 rounded-xl shadow-lg border-b-4 border-orange-700 active:border-b-0 flex items-center gap-2"
            >
              <User className="w-5 h-5" />
              Criar Personagem
            </motion.button>
          </motion.div>
        )}

        {stage === 'route' && (
          /* Route Selection Screen */
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl font-bold text-white mb-2">Olá, {playerName}!</h2>
              <p className="text-gray-400">Seu pai oferece duas opções...</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 max-w-md w-full">
              {/* Academic Route */}
              <motion.button
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRouteSelect('academic')}
                className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-left shadow-2xl border-b-4 border-blue-700 active:border-b-0"
              >
                <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
                  <Image
                    src="/images/protagonista_estudante.png"
                    alt="Estudante"
                    fill
                    className="object-contain"
                  />
                </div>
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-blue-400/30 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl">🎓 Vida Acadêmica</h3>
                      <p className="text-blue-200 text-sm">Segurança e estabilidade</p>
                    </div>
                  </div>
                  
                  <ul className="text-blue-100 text-sm space-y-1 ml-2">
                    <li>✅ Carro de R$ 100.000</li>
                    <li>✅ Faculdade paga pelo pai</li>
                    <li>✅ Apartamento mobiliado</li>
                    <li>✅ Emprego garantido na empresa</li>
                  </ul>

                  <div className="flex items-center justify-end mt-4">
                    <span className="text-white font-bold">Escolher</span>
                    <ChevronRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.button>

              {/* Entrepreneur Route */}
              <motion.button
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRouteSelect('entrepreneur')}
                className="relative overflow-hidden bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-6 text-left shadow-2xl border-b-4 border-green-700 active:border-b-0"
              >
                <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
                  <Image
                    src="/images/protagonista_empresario.png"
                    alt="Empresário"
                    fill
                    className="object-contain"
                  />
                </div>
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-green-400/30 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl">💼 Empreendedorismo</h3>
                      <p className="text-green-200 text-sm">Risco e recompensa</p>
                    </div>
                  </div>
                  
                  <ul className="text-green-100 text-sm space-y-1 ml-2">
                    <li>💰 R$ 100.000 na conta</li>
                    <li>🏪 Abrir seu próprio negócio</li>
                    <li>📈 Liberdade total de escolhas</li>
                    <li>⚠️ Maior risco, maior recompensa</li>
                  </ul>

                  <div className="flex items-center justify-end mt-4">
                    <span className="text-white font-bold">Escolher</span>
                    <ChevronRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Back Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={() => setStage('character')}
              className="mt-6 text-gray-400 text-sm hover:text-white transition-colors"
            >
              ← Editar Personagem
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
