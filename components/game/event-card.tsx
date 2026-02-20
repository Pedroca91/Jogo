'use client';

import { GameEvent, EventChoice } from '@/lib/game-types';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface EventCardProps {
  event: GameEvent;
  onChoice: (choice: EventChoice) => void;
  turn?: number;
}

export function EventCard({ event, onChoice, turn }: EventCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: -20 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-2xl border border-slate-700 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="bg-blue-600/20 p-3 rounded-lg">
          <AlertCircle className="w-6 h-6 text-blue-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-white font-bold text-xl">{event?.title ?? 'Evento'}</h3>
          {turn !== undefined && <p className="text-slate-400 text-sm mt-1">Turno {turn}</p>}
        </div>
      </div>

      {/* Descrição */}
      <div className="bg-slate-700/30 rounded-lg p-4 mb-6">
        <p className="text-slate-300 leading-relaxed">
          {event?.description ?? 'Nenhuma descrição disponível.'}
        </p>
      </div>

      {/* Escolhas */}
      {event?.choices && event.choices.length > 0 && (
        <div className="space-y-3">
          <p className="text-slate-400 text-sm font-semibold mb-2">O que você faz?</p>
          {event.choices.map((choice, index) => (
            <ChoiceButton
              key={index}
              choice={choice}
              onClick={() => onChoice(choice)}
              index={index}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function ChoiceButton({ 
  choice, 
  onClick, 
  index 
}: { 
  choice: EventChoice; 
  onClick: () => void;
  index: number;
}) {
  const impact = choice?.impact;
  const hasPositive = (impact?.money ?? 0) > 0 || (impact?.reputation ?? 0) > 0 || (impact?.mentalHealth ?? 0) > 0;
  const hasNegative = (impact?.money ?? 0) < 0 || (impact?.reputation ?? 0) < 0 || (impact?.mentalHealth ?? 0) < 0;

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="w-full bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 rounded-lg p-4 text-left transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-white font-medium group-hover:text-blue-400 transition-colors flex-1">
          {choice?.text ?? 'Opção desconhecida'}
        </p>
        
        {/* Ícones de impacto */}
        <div className="flex gap-1">
          {hasPositive && <CheckCircle className="w-4 h-4 text-green-400" />}
          {hasNegative && <XCircle className="w-4 h-4 text-red-400" />}
        </div>
      </div>

      {/* Impactos */}
      <div className="flex flex-wrap gap-2 mt-2">
        {impact?.money !== undefined && impact.money !== 0 && (
          <span className={`text-xs px-2 py-1 rounded ${
            impact.money > 0 ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
          }`}>
            {impact.money > 0 ? '+' : ''}{impact.money.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        )}
        {impact?.reputation !== undefined && impact.reputation !== 0 && (
          <span className={`text-xs px-2 py-1 rounded ${
            impact.reputation > 0 ? 'bg-yellow-600/20 text-yellow-400' : 'bg-orange-600/20 text-orange-400'
          }`}>
            {impact.reputation > 0 ? '+' : ''}{impact.reputation} Rep.
          </span>
        )}
        {impact?.mentalHealth !== undefined && impact.mentalHealth !== 0 && (
          <span className={`text-xs px-2 py-1 rounded ${
            impact.mentalHealth > 0 ? 'bg-pink-600/20 text-pink-400' : 'bg-purple-600/20 text-purple-400'
          }`}>
            {impact.mentalHealth > 0 ? '+' : ''}{impact.mentalHealth} Saúde
          </span>
        )}
      </div>
    </motion.button>
  );
}
