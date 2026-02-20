'use client';

import { useGameStore } from '@/lib/game-store';
import { formatMoney, formatAge } from '@/lib/game-utils';
import { Smartphone, DollarSign, Heart, Star, Calendar } from 'lucide-react';
import { useState } from 'react';
import { PhoneMenu } from './phone-menu';
import Image from 'next/image';

export function HUD() {
  const stats = useGameStore((state) => state?.stats);
  const [showPhone, setShowPhone] = useState(false);

  if (!stats) return null;

  return (
    <>
      {/* HUD Principal */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 via-black/60 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Stats da Esquerda */}
            <div className="flex items-center gap-4 flex-1">
              {/* Dinheiro */}
              <div className="flex items-center gap-2 bg-green-600/20 backdrop-blur px-3 py-2 rounded-lg border border-green-500/30">
                <div className="relative w-6 h-6">
                  <Image
                    src="/images/icon-money.png"
                    alt="Dinheiro"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-green-400 font-bold text-lg">
                  {formatMoney(stats.money)}
                </span>
              </div>

              {/* Idade */}
              <div className="flex items-center gap-2 bg-purple-600/20 backdrop-blur px-3 py-2 rounded-lg border border-purple-500/30">
                <div className="relative w-6 h-6">
                  <Image
                    src="/images/icon-age.png"
                    alt="Idade"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-purple-400 font-semibold">
                  {Math.floor(stats.age)} anos
                </span>
              </div>
            </div>

            {/* Stats da Direita */}
            <div className="flex items-center gap-4">
              {/* Reputação */}
              <div className="flex items-center gap-2 bg-yellow-600/20 backdrop-blur px-3 py-2 rounded-lg border border-yellow-500/30">
                <div className="relative w-6 h-6">
                  <Image
                    src="/images/icon-reputation.png"
                    alt="Reputação"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-yellow-400 font-semibold text-sm">
                    {stats.reputation}/100
                  </span>
                  <div className="w-16 h-1 bg-yellow-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 transition-all duration-300"
                      style={{ width: `${stats.reputation}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Saúde Mental */}
              <div className="flex items-center gap-2 bg-pink-600/20 backdrop-blur px-3 py-2 rounded-lg border border-pink-500/30">
                <div className="relative w-6 h-6">
                  <Image
                    src="/images/icon-mental-health.png"
                    alt="Saúde Mental"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-pink-400 font-semibold text-sm">
                    {stats.mentalHealth}/100
                  </span>
                  <div className="w-16 h-1 bg-pink-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-pink-400 transition-all duration-300"
                      style={{ width: `${stats.mentalHealth}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Botão Celular */}
              <button
                onClick={() => setShowPhone(true)}
                className="bg-blue-600/20 backdrop-blur px-4 py-2 rounded-lg border border-blue-500/30 hover:bg-blue-600/40 transition-all duration-200 flex items-center gap-2 group"
              >
                <Smartphone className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-blue-400 font-semibold hidden sm:inline">Celular</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Phone Menu Modal */}
      {showPhone && <PhoneMenu onClose={() => setShowPhone(false)} />}
    </>
  );
}
