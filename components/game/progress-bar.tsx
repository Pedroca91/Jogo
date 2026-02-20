'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  color?: 'green' | 'blue' | 'yellow' | 'pink' | 'purple' | 'red';
  showValue?: boolean;
}

const colorClasses = {
  green: {
    bg: 'bg-green-900/30',
    fill: 'bg-green-500',
    text: 'text-green-400',
  },
  blue: {
    bg: 'bg-blue-900/30',
    fill: 'bg-blue-500',
    text: 'text-blue-400',
  },
  yellow: {
    bg: 'bg-yellow-900/30',
    fill: 'bg-yellow-500',
    text: 'text-yellow-400',
  },
  pink: {
    bg: 'bg-pink-900/30',
    fill: 'bg-pink-500',
    text: 'text-pink-400',
  },
  purple: {
    bg: 'bg-purple-900/30',
    fill: 'bg-purple-500',
    text: 'text-purple-400',
  },
  red: {
    bg: 'bg-red-900/30',
    fill: 'bg-red-500',
    text: 'text-red-400',
  },
};

export function ProgressBar({ 
  value, 
  max, 
  label, 
  color = 'blue', 
  showValue = true 
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const colors = colorClasses[color];

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-slate-300 text-sm font-medium">{label}</span>
          {showValue && (
            <span className={`text-sm font-semibold ${colors.text}`}>
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div className={`w-full h-3 ${colors.bg} rounded-full overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full ${colors.fill} rounded-full`}
        />
      </div>
    </div>
  );
}
