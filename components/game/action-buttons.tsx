'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useGameStore } from '@/lib/game-store';

interface ActionButtonProps {
  icon: string;
  label: string;
  onClick: () => void;
  color?: string;
}

function ActionButton({ icon, label, onClick, color = 'bg-green-600' }: ActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${color} rounded-xl p-3 flex flex-col items-center gap-1 shadow-lg min-w-[80px]`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-white text-xs font-bold">{label}</span>
    </motion.button>
  );
}

interface ActionButtonsProps {
  onAction: (action: string) => void;
}

export function ActionButtons({ onAction }: ActionButtonsProps) {
  const { chosenRoute } = useGameStore();

  const academicActions = [
    { icon: '📚', label: 'Estudar', action: 'study', color: 'bg-blue-600' },
    { icon: '🎉', label: 'Festa', action: 'party', color: 'bg-pink-600' },
    { icon: '💼', label: 'Estágio', action: 'internship', color: 'bg-purple-600' },
    { icon: '🍔', label: 'Comer', action: 'eat', color: 'bg-orange-600' },
  ];

  const entrepreneurActions = [
    { icon: '📈', label: 'Trabalhar', action: 'work', color: 'bg-green-600' },
    { icon: '📢', label: 'Marketing', action: 'marketing', color: 'bg-blue-600' },
    { icon: '👥', label: 'Contratar', action: 'hire', color: 'bg-purple-600' },
    { icon: '🍔', label: 'Comer', action: 'eat', color: 'bg-orange-600' },
  ];

  const actions = chosenRoute === 'academic' ? academicActions : entrepreneurActions;

  return (
    <div className="fixed left-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-40">
      {actions.map((action, index) => (
        <motion.div
          key={action.action}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        >
          <ActionButton
            icon={action.icon}
            label={action.label}
            onClick={() => onAction(action.action)}
            color={action.color}
          />
        </motion.div>
      ))}
    </div>
  );
}
