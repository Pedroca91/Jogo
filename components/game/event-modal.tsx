'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { GameEvent, EventChoice } from '@/lib/game-types';
import { formatMoney } from '@/lib/game-utils';
import { TrendingUp, TrendingDown, Heart, Star, DollarSign } from 'lucide-react';

interface EventModalProps {
  event: GameEvent;
  onChoice: (choice: EventChoice) => void;
}

function ImpactBadge({ value, type }: { value: number; type: 'money' | 'reputation' | 'health' }) {
  if (value === 0) return null;
  
  const isPositive = value > 0;
  const icons = {
    money: <DollarSign className="w-3 h-3" />,
    reputation: <Star className="w-3 h-3" />,
    health: <Heart className="w-3 h-3" />,
  };
  
  const labels = {
    money: type === 'money' && Math.abs(value) >= 1000 ? formatMoney(value) : `${isPositive ? '+' : ''}${value}`,
    reputation: `${isPositive ? '+' : ''}${value}`,
    health: `${isPositive ? '+' : ''}${value}`,
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
      isPositive 
        ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
        : 'bg-red-500/20 text-red-300 border border-red-500/30'
    }`}>
      {icons[type]}
      {labels[type]}
    </span>
  );
}

export function EventModal({ event, onChoice }: EventModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

        {/* Content */}
        <motion.div
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          className="relative w-full max-w-md bg-slate-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-500 p-5">
            <h2 className="text-white text-xl font-bold text-center">
              {event.title}
            </h2>
          </div>

          {/* Description */}
          <div className="p-5 bg-slate-800/50">
            <p className="text-slate-300 text-center text-sm leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Choices */}
          <div className="p-4 space-y-3 max-h-[50vh] overflow-y-auto">
            {event.choices.map((choice, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onChoice(choice)}
                className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 rounded-xl p-4 text-left transition-all border border-slate-600 hover:border-slate-500"
              >
                <p className="text-white font-medium mb-3">
                  {choice.text}
                </p>
                
                {/* Impact indicators */}
                <div className="flex flex-wrap gap-2">
                  <ImpactBadge value={choice.impact.money} type="money" />
                  <ImpactBadge value={choice.impact.reputation} type="reputation" />
                  <ImpactBadge value={choice.impact.mentalHealth} type="health" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
