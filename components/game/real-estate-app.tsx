'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { AVAILABLE_PROPERTIES } from '@/lib/game-constants';
import { formatMoney } from '@/lib/game-utils';
import { X, Home, Building2, Castle, Check, MapPin } from 'lucide-react';
import { Property } from '@/lib/game-types';

interface RealEstateAppProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RealEstateApp({ isOpen, onClose }: RealEstateAppProps) {
  const { stats, ownedProperties, currentHome, buyProperty, sellProperty, setCurrentHome, skills } = useGameStore();
  const [tab, setTab] = useState<'buy' | 'owned'>('buy');
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  const negotiationSkill = skills.find(s => s.id === 'negotiation');
  const discount = negotiationSkill ? negotiationSkill.level * 0.02 : 0;

  const handleBuy = (propertyId: string) => {
    const success = buyProperty(propertyId);
    if (success) {
      setSelectedProperty(null);
      setTab('owned');
    }
  };

  const handleSell = (propertyId: string) => {
    sellProperty(propertyId);
    setSelectedProperty(null);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'apartment': return '🏬';
      case 'house': return '🏠';
      case 'mansion': return '🏰';
      case 'penthouse': return '🌆';
      default: return '🏢';
    }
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
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Home className="w-6 h-6 text-white" />
                  <h2 className="text-white text-xl font-bold">Imobiliária</h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <p className="text-emerald-100 text-sm mt-1">Saldo: {formatMoney(stats.money)}</p>
              {discount > 0 && (
                <p className="text-emerald-200 text-xs">🤝 Desconto negociação: {(discount * 100).toFixed(0)}%</p>
              )}
            </div>

            {/* Tabs */}
            <div className="flex bg-slate-800">
              <button
                onClick={() => setTab('buy')}
                className={`flex-1 py-3 text-sm font-medium transition-all ${
                  tab === 'buy' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                🏠 Comprar
              </button>
              <button
                onClick={() => setTab('owned')}
                className={`flex-1 py-3 text-sm font-medium transition-all ${
                  tab === 'owned' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                📋 Meus Imóveis ({ownedProperties.length})
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {tab === 'buy' && (
                <>
                  {AVAILABLE_PROPERTIES.map(property => {
                    const owned = ownedProperties.find(p => p.id === property.id);
                    const canAfford = stats.money >= property.price * (1 - discount);
                    const finalPrice = Math.floor(property.price * (1 - discount));

                    return (
                      <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-slate-800/80 rounded-xl p-4 border ${
                          owned ? 'border-emerald-500/50' : canAfford ? 'border-slate-700' : 'border-red-500/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-4xl">{property.image}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-white font-bold">{property.name}</h3>
                              {owned && <span className="text-xs bg-emerald-500 px-2 py-0.5 rounded-full text-white">Seu</span>}
                            </div>
                            <div className="flex items-center gap-1 text-slate-400 text-xs mt-1">
                              <MapPin className="w-3 h-3" />
                              {property.location}
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Preço:</span>
                                <span className="text-emerald-400 ml-1">{formatMoney(finalPrice)}</span>
                                {discount > 0 && property.price !== finalPrice && (
                                  <span className="text-slate-500 line-through ml-1 text-[10px]">{formatMoney(property.price)}</span>
                                )}
                              </div>
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Mensal:</span>
                                <span className="text-red-400 ml-1">-{formatMoney(property.monthlyExpense)}</span>
                              </div>
                            </div>
                            <div className="text-xs text-yellow-400 mt-1">
                              ⭐ +{property.reputationBonus} reputação
                            </div>
                          </div>
                        </div>
                        {!owned && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={!canAfford}
                            onClick={() => handleBuy(property.id)}
                            className={`w-full mt-3 py-2 rounded-lg font-bold text-sm ${
                              canAfford
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {canAfford ? '🏠 Comprar' : '💸 Sem Dinheiro'}
                          </motion.button>
                        )}
                      </motion.div>
                    );
                  })}
                </>
              )}

              {tab === 'owned' && (
                <>
                  {ownedProperties.length === 0 ? (
                    <div className="text-center py-10 text-slate-400">
                      <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Você não possui imóveis</p>
                      <p className="text-sm">Compre seu primeiro imóvel!</p>
                    </div>
                  ) : (
                    ownedProperties.map(property => (
                      <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-slate-800/80 rounded-xl p-4 border ${
                          currentHome === property.id ? 'border-emerald-500' : 'border-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-4xl">{property.image}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-white font-bold">{property.name}</h3>
                              {currentHome === property.id && (
                                <span className="text-xs bg-emerald-500 px-2 py-0.5 rounded-full text-white flex items-center gap-1">
                                  <Check className="w-3 h-3" /> Moradia Atual
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-slate-400 text-xs mt-1">
                              <MapPin className="w-3 h-3" />
                              {property.location}
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Valor:</span>
                                <span className="text-emerald-400 ml-1">{formatMoney(property.price)}</span>
                              </div>
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Venda:</span>
                                <span className="text-yellow-400 ml-1">{formatMoney(property.price * 0.85)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          {currentHome !== property.id && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setCurrentHome(property.id)}
                              className="flex-1 py-2 rounded-lg font-bold text-sm bg-emerald-600 text-white"
                            >
                              🏠 Morar Aqui
                            </motion.button>
                          )}
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSell(property.id)}
                            className="flex-1 py-2 rounded-lg font-bold text-sm bg-red-600/80 text-white"
                          >
                            💰 Vender
                          </motion.button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
