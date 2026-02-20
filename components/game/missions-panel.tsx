'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { formatMoney } from '@/lib/game-utils';
import { X, Star, Gift, Trophy, ChevronRight, Sparkles } from 'lucide-react';
import { PlayerMission } from '@/lib/game-types';

interface MissionsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

function LevelUpNotification({ 
  level, 
  reward, 
  onClose 
}: { 
  level: number; 
  reward: number; 
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-8 text-center max-w-sm mx-4"
        onClick={e => e.stopPropagation()}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: 2 }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>
        
        <h2 className="text-3xl font-bold text-white mb-2">LEVEL UP!</h2>
        <p className="text-yellow-100 text-xl mb-4">Você alcançou o nível {level}!</p>
        
        <div className="bg-white/20 rounded-xl p-4 mb-6">
          <p className="text-white/80 text-sm">Recompensa:</p>
          <p className="text-white font-bold text-2xl">{formatMoney(reward)}</p>
        </div>

        <button
          onClick={onClose}
          className="bg-white text-orange-600 font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-yellow-50 transition-colors"
        >
          Continuar
        </button>
      </motion.div>
    </motion.div>
  );
}

function MissionCard({ 
  mission, 
  onClaim 
}: { 
  mission: PlayerMission; 
  onClaim: (id: string) => void;
}) {
  const progressPercent = Math.min(100, (mission.progress / mission.target) * 100);
  const isComplete = mission.completed && !mission.claimed;
  const isClaimed = mission.claimed;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`rounded-xl p-4 mb-3 border-2 ${
        isClaimed 
          ? 'bg-slate-800/50 border-slate-700 opacity-60' 
          : isComplete 
            ? 'bg-gradient-to-r from-green-600/30 to-emerald-600/30 border-green-500' 
            : 'bg-slate-800/80 border-slate-600'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`text-3xl ${
          isClaimed ? 'grayscale' : isComplete ? 'animate-bounce' : ''
        }`}>
          {mission.icon}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className={`font-bold ${
              isClaimed ? 'text-slate-500' : 'text-white'
            }`}>
              {mission.title}
            </h3>
            {isClaimed && (
              <span className="text-xs bg-slate-700 text-slate-400 px-2 py-1 rounded">
                Completa
              </span>
            )}
          </div>
          
          <p className={`text-sm mb-2 ${
            isClaimed ? 'text-slate-600' : 'text-slate-400'
          }`}>
            {mission.description}
          </p>

          {/* Progress Bar */}
          {!isClaimed && (
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">
                  {mission.type === 'money' || mission.type === 'investment' 
                    ? formatMoney(mission.progress)
                    : mission.progress
                  }
                </span>
                <span className="text-slate-400">
                  {mission.type === 'money' || mission.type === 'investment'
                    ? formatMoney(mission.target)
                    : mission.target
                  }
                </span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5 }}
                  className={`h-full rounded-full ${
                    isComplete 
                      ? 'bg-gradient-to-r from-green-400 to-emerald-400' 
                      : 'bg-gradient-to-r from-blue-400 to-cyan-400'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Rewards */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs">
              <span className={isClaimed ? 'text-slate-600' : 'text-green-400'}>
                💰 {formatMoney(mission.reward)}
              </span>
              <span className={isClaimed ? 'text-slate-600' : 'text-yellow-400'}>
                ⭐ {mission.xpReward} XP
              </span>
            </div>

            {/* Claim Button */}
            {isComplete && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onClaim(mission.id)}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-sm py-2 px-4 rounded-lg shadow-lg flex items-center gap-1"
              >
                <Gift className="w-4 h-4" />
                Resgatar
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MissionsPanel({ isOpen, onClose }: MissionsPanelProps) {
  const { levelSystem, activeMissions, completedMissionsCount, claimMissionReward } = useGameStore();
  const [levelUpInfo, setLevelUpInfo] = useState<{ level: number; reward: number } | null>(null);

  const xpPercent = (levelSystem.currentXP / levelSystem.xpToNextLevel) * 100;

  const handleClaimReward = (missionId: string) => {
    const result = claimMissionReward(missionId);
    if (result?.leveledUp) {
      setLevelUpInfo({ level: result.newLevel, reward: result.levelReward });
    }
  };

  // Sort missions: incomplete first, then by completion status
  const sortedMissions = [...activeMissions].sort((a, b) => {
    if (a.claimed !== b.claimed) return a.claimed ? 1 : -1;
    if (a.completed !== b.completed) return a.completed ? -1 : 1;
    return 0;
  });

  const completableMissions = activeMissions.filter(m => m.completed && !m.claimed);

  return (
    <>
      {/* Level Up Notification */}
      <AnimatePresence>
        {levelUpInfo && (
          <LevelUpNotification
            level={levelUpInfo.level}
            reward={levelUpInfo.reward}
            onClose={() => setLevelUpInfo(null)}
          />
        )}
      </AnimatePresence>

      {/* Missions Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 flex items-end sm:items-center justify-center"
            onClick={onClose}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-slate-900 w-full sm:w-[450px] max-h-[85vh] rounded-t-3xl sm:rounded-3xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-yellow-300" />
                    <h2 className="text-xl font-bold text-white">Missões</h2>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Level Display */}
                <div className="bg-white/10 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-xl">{levelSystem.level}</span>
                      </div>
                      <div>
                        <p className="text-white font-bold">Nível {levelSystem.level}</p>
                        <p className="text-purple-200 text-sm">{completedMissionsCount} missões completas</p>
                      </div>
                    </div>
                    {completableMissions.length > 0 && (
                      <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                        {completableMissions.length} pronta{completableMissions.length > 1 ? 's' : ''}!
                      </div>
                    )}
                  </div>

                  {/* XP Bar */}
                  <div>
                    <div className="flex justify-between text-xs text-purple-200 mb-1">
                      <span>XP: {levelSystem.currentXP} / {levelSystem.xpToNextLevel}</span>
                      <span>Próximo nível</span>
                    </div>
                    <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${xpPercent}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Missions List */}
              <div className="p-4 overflow-y-auto max-h-[50vh]">
                {sortedMissions.length === 0 ? (
                  <div className="text-center py-8">
                    <Sparkles className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500">Nenhuma missão ativa</p>
                  </div>
                ) : (
                  sortedMissions.map(mission => (
                    <MissionCard
                      key={mission.id}
                      mission={mission}
                      onClaim={handleClaimReward}
                    />
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Small badge to show on HUD
export function MissionsBadge({ onClick }: { onClick: () => void }) {
  const { levelSystem, activeMissions } = useGameStore();
  const completableMissions = activeMissions.filter(m => m.completed && !m.claimed);
  const xpPercent = (levelSystem.currentXP / levelSystem.xpToNextLevel) * 100;

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-2 flex items-center gap-2 shadow-lg"
    >
      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">{levelSystem.level}</span>
      </div>
      
      <div className="hidden sm:block">
        <p className="text-white text-xs font-bold">Nível {levelSystem.level}</p>
        <div className="w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-yellow-400 rounded-full transition-all duration-300"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
      </div>

      {/* Notification dot */}
      {completableMissions.length > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
          {completableMissions.length}
        </span>
      )}
    </motion.button>
  );
}
