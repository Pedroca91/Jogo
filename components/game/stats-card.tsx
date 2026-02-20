'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'yellow' | 'pink' | 'purple';
  delay?: number;
}

const colorClasses = {
  blue: 'from-blue-600 to-blue-800 border-blue-500/30',
  green: 'from-green-600 to-green-800 border-green-500/30',
  yellow: 'from-yellow-600 to-yellow-800 border-yellow-500/30',
  pink: 'from-pink-600 to-pink-800 border-pink-500/30',
  purple: 'from-purple-600 to-purple-800 border-purple-500/30',
};

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  color = 'blue',
  delay = 0
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-lg p-4 border shadow-lg`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-white/70 text-sm font-medium">{title}</p>
          <p className="text-white text-2xl font-bold mt-1">{value}</p>
          {subtitle && <p className="text-white/60 text-xs mt-1">{subtitle}</p>}
        </div>
        <div className="bg-white/10 p-2 rounded-lg">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
