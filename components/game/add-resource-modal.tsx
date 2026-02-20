'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type ResourceType = 'money' | 'health' | 'reputation';

interface AddResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: ResourceType;
  onConfirm: (amount: number) => void;
}

const resourceConfig: Record<ResourceType, { title: string; emoji: string; color: string }> = {
  money: { title: 'Adicionar Dinheiro', emoji: '💰', color: 'from-green-600 to-emerald-600' },
  health: { title: 'Adicionar Saúde Mental', emoji: '❤️', color: 'from-red-600 to-pink-600' },
  reputation: { title: 'Adicionar Reputação', emoji: '⭐', color: 'from-yellow-600 to-orange-600' },
};

export function AddResourceModal({ isOpen, onClose, type, onConfirm }: AddResourceModalProps) {
  const [amount, setAmount] = useState('');
  const config = resourceConfig[type];

  const quickAmounts = type === 'money' 
    ? [1000, 5000, 10000, 50000, 100000] 
    : [5, 10, 20, 50];

  const handleConfirm = () => {
    const value = parseInt(amount);
    if (value > 0) {
      onConfirm(value);
      setAmount('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="bg-slate-900 rounded-2xl w-full max-w-sm overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${config.color} p-4 flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{config.emoji}</span>
                <h3 className="text-white font-bold">{config.title}</h3>
              </div>
              <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder={type === 'money' ? 'Digite o valor' : 'Digite a quantidade'}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              />

              <p className="text-slate-400 text-sm mb-2">Valores rápidos:</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {quickAmounts.map(val => (
                  <button
                    key={val}
                    onClick={() => setAmount(String(val))}
                    className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    {type === 'money' ? (val >= 1000 ? `R$ ${val/1000}k` : `R$ ${val}`) : `+${val}`}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="flex-1 bg-slate-700 text-white py-3 rounded-xl hover:bg-slate-600 transition-colors"
                >
                  Cancelar
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirm}
                  disabled={!amount || parseInt(amount) <= 0}
                  className={`flex-1 bg-gradient-to-r ${config.color} text-white py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  Adicionar
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
