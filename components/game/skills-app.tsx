'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { X, Star, TrendingUp } from 'lucide-react';

interface SkillsAppProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SkillsApp({ isOpen, onClose }: SkillsAppProps) {
  const { skills, stats } = useGameStore();

  const getSkillDescription = (skillId: string, level: number) => {
    switch (skillId) {
      case 'charisma':
        return `+${level * 10}% ganho de reputação`;
      case 'intelligence':
        return `+${level * 5}% melhores notas`;
      case 'business_sense':
        return `+${level * 5}% receita dos negócios`;
      case 'luck':
        return `+${level * 5}% chances em eventos`;
      case 'negotiation':
        return `-${level * 2}% em compras`;
      case 'marketing':
        return `+${level * 8}% clientes`;
      case 'leadership':
        return `+${level * 3}% produtividade funcionários`;
      default:
        return 'Skill especial';
    }
  };

  const getTotalSkillLevel = () => {
    return skills.reduce((sum, s) => sum + s.level, 0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="relative bg-slate-900 w-full max-w-md h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-white" />
                  <h2 className="text-white text-xl font-bold">Habilidades</h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 text-sm">
                <span className="text-purple-200">Nível Total de Skills:</span>
                <span className="text-white font-bold text-lg">{getTotalSkillLevel()}</span>
              </div>
            </div>

            {/* Info */}
            <div className="bg-slate-800/50 p-3 text-center text-xs text-slate-400">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              Skills evoluem automaticamente com suas ações no jogo
            </div>

            {/* Skills List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {skills.map(skill => {
                const xpPercent = skill.level >= skill.maxLevel ? 100 : (skill.xp / skill.xpToNext) * 100;
                
                return (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-800/80 rounded-xl p-4 border border-slate-700"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{skill.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-white font-bold">{skill.name}</h3>
                          <span className="text-purple-400 font-bold">Lv. {skill.level}/{skill.maxLevel}</span>
                        </div>
                        <p className="text-slate-400 text-xs mt-0.5">{skill.description}</p>
                        
                        {/* XP Progress Bar */}
                        <div className="mt-2">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">XP</span>
                            <span className="text-slate-400">
                              {skill.level >= skill.maxLevel ? 'MAX' : `${skill.xp}/${skill.xpToNext}`}
                            </span>
                          </div>
                          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${xpPercent}%` }}
                              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                            />
                          </div>
                        </div>

                        {/* Bonus Info */}
                        <div className="mt-2 bg-purple-500/20 px-2 py-1 rounded text-xs text-purple-300">
                          ✨ {getSkillDescription(skill.id, skill.level)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tips */}
            <div className="bg-slate-800 p-4 border-t border-slate-700">
              <h4 className="text-white font-bold text-sm mb-2">💡 Como evoluir skills:</h4>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• <span className="text-purple-400">Negociação:</span> Compre propriedades e veículos</li>
                <li>• <span className="text-orange-400">Visão de Negócios:</span> Abra negócios e faça upgrades</li>
                <li>• <span className="text-blue-400">Liderança:</span> Contrate funcionários</li>
                <li>• <span className="text-pink-400">Marketing:</span> Faça upgrades de marketing</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
