'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { ALL_BUSINESS_TYPES, BUSINESS_UPGRADES, getAvailableUpgrades } from '@/lib/game-constants';
import { formatMoney } from '@/lib/game-utils';
import { X, Building, Plus, Users, TrendingUp, Zap, Store, ChevronRight } from 'lucide-react';
import { BusinessType, OwnedBusiness } from '@/lib/game-types';

interface BusinessManagerAppProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BusinessManagerApp({ isOpen, onClose }: BusinessManagerAppProps) {
  const { stats, ownedBusinesses, openNewBusiness, upgradeBusiness, hirEmployee, skills } = useGameStore();
  const [tab, setTab] = useState<'my-businesses' | 'open-new'>('my-businesses');
  const [selectedBusiness, setSelectedBusiness] = useState<OwnedBusiness | null>(null);
  const [newBusinessName, setNewBusinessName] = useState('');

  const businessSkill = skills.find(s => s.id === 'business_sense');
  const revenueBonus = businessSkill ? businessSkill.level * 0.05 : 0;

  const handleOpenBusiness = (type: BusinessType) => {
    const success = openNewBusiness(type, newBusinessName || '');
    if (success) {
      setNewBusinessName('');
      setTab('my-businesses');
    }
  };

  const handleUpgrade = (businessId: string, upgradeId: string) => {
    upgradeBusiness(businessId, upgradeId);
  };

  const handleHire = (businessId: string) => {
    hirEmployee(businessId);
  };

  const getBusinessIcon = (type: string) => {
    const business = ALL_BUSINESS_TYPES.find(b => b.id === type);
    return business?.icon || '🏪';
  };

  const getTotalMonthlyRevenue = () => {
    return ownedBusinesses.reduce((sum, b) => sum + b.monthlyRevenue, 0);
  };

  const getTotalMonthlyExpenses = () => {
    return ownedBusinesses.reduce((sum, b) => sum + b.monthlyExpenses, 0);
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
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building className="w-6 h-6 text-white" />
                  <h2 className="text-white text-xl font-bold">Meus Negócios</h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <div>
                  <span className="text-orange-200">Receita:</span>
                  <span className="text-white font-bold ml-1">+{formatMoney(getTotalMonthlyRevenue())}/mês</span>
                </div>
                <div>
                  <span className="text-orange-200">Lucro:</span>
                  <span className="text-emerald-300 font-bold ml-1">+{formatMoney(getTotalMonthlyRevenue() - getTotalMonthlyExpenses())}/mês</span>
                </div>
              </div>
              {revenueBonus > 0 && (
                <p className="text-orange-200 text-xs mt-1">📊 Bônus visão de negócios: +{(revenueBonus * 100).toFixed(0)}% receita</p>
              )}
            </div>

            {/* Tabs */}
            <div className="flex bg-slate-800">
              <button
                onClick={() => { setTab('my-businesses'); setSelectedBusiness(null); }}
                className={`flex-1 py-3 text-sm font-medium transition-all ${
                  tab === 'my-businesses' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                🏪 Meus Negócios ({ownedBusinesses.length})
              </button>
              <button
                onClick={() => { setTab('open-new'); setSelectedBusiness(null); }}
                className={`flex-1 py-3 text-sm font-medium transition-all ${
                  tab === 'open-new' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                ➕ Abrir Novo
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {tab === 'my-businesses' && !selectedBusiness && (
                <>
                  {ownedBusinesses.length === 0 ? (
                    <div className="text-center py-10 text-slate-400">
                      <Store className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Você não possui negócios</p>
                      <p className="text-sm">Abra seu primeiro negócio!</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTab('open-new')}
                        className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-lg font-bold"
                      >
                        + Abrir Negócio
                      </motion.button>
                    </div>
                  ) : (
                    ownedBusinesses.map(business => (
                      <motion.div
                        key={business.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => setSelectedBusiness(business)}
                        className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 cursor-pointer hover:border-orange-500/50 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-3xl">{getBusinessIcon(business.type)}</div>
                            <div>
                              <h3 className="text-white font-bold">{business.name}</h3>
                              <div className="flex items-center gap-2 text-xs text-slate-400">
                                <span>Nível {business.level}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {business.employees}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-500" />
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-emerald-500/20 px-2 py-1 rounded text-emerald-400">
                            <TrendingUp className="w-3 h-3 inline mr-1" />
                            +{formatMoney(business.monthlyRevenue)}/mês
                          </div>
                          <div className="bg-red-500/20 px-2 py-1 rounded text-red-400">
                            -{formatMoney(business.monthlyExpenses)}/mês
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </>
              )}

              {tab === 'my-businesses' && selectedBusiness && (
                <>
                  <button
                    onClick={() => setSelectedBusiness(null)}
                    className="text-slate-400 text-sm flex items-center gap-1 mb-2"
                  >
                    ← Voltar
                  </button>
                  
                  <div className="bg-slate-800/80 rounded-xl p-4 border border-orange-500/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-4xl">{getBusinessIcon(selectedBusiness.type)}</div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{selectedBusiness.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <span className="bg-orange-500/30 px-2 py-0.5 rounded text-orange-400">Nível {selectedBusiness.level}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs">Receita Mensal</p>
                        <p className="text-emerald-400 font-bold">+{formatMoney(selectedBusiness.monthlyRevenue)}</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs">Despesas</p>
                        <p className="text-red-400 font-bold">-{formatMoney(selectedBusiness.monthlyExpenses)}</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs">Funcionários</p>
                        <p className="text-blue-400 font-bold">{selectedBusiness.employees}</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs">Lucro Líquido</p>
                        <p className="text-yellow-400 font-bold">+{formatMoney(selectedBusiness.monthlyRevenue - selectedBusiness.monthlyExpenses)}</p>
                      </div>
                    </div>

                    {/* Hire Employee */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleHire(selectedBusiness.id)}
                      disabled={stats.money < 2000 + selectedBusiness.employees * 500}
                      className="w-full py-3 rounded-lg font-bold text-sm bg-blue-600 text-white mb-3 disabled:bg-slate-700 disabled:text-slate-500"
                    >
                      <Users className="w-4 h-4 inline mr-2" />
                      Contratar Funcionário ({formatMoney(2000 + selectedBusiness.employees * 500)})
                    </motion.button>

                    {/* Available Upgrades */}
                    <h4 className="text-white font-bold text-sm mb-2">Melhorias Disponíveis</h4>
                    <div className="space-y-2">
                      {getAvailableUpgrades(selectedBusiness).length === 0 ? (
                        <p className="text-slate-500 text-sm">Nenhuma melhoria disponível no momento</p>
                      ) : (
                        getAvailableUpgrades(selectedBusiness).map(upgrade => (
                          <div key={upgrade.id} className="bg-slate-700/50 p-3 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">{upgrade.icon}</span>
                                <div>
                                  <p className="text-white font-medium text-sm">{upgrade.name}</p>
                                  <p className="text-slate-400 text-xs">{upgrade.description}</p>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <div className="text-xs">
                                <span className="text-emerald-400">+{upgrade.revenueBoost}% receita</span>
                                {upgrade.expenseBoost !== 0 && (
                                  <span className={`ml-2 ${upgrade.expenseBoost > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                                    {upgrade.expenseBoost > 0 ? '+' : ''}{upgrade.expenseBoost}% despesas
                                  </span>
                                )}
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                disabled={stats.money < upgrade.cost}
                                onClick={() => handleUpgrade(selectedBusiness.id, upgrade.id)}
                                className="px-3 py-1 bg-orange-600 text-white text-xs rounded-lg font-bold disabled:bg-slate-600"
                              >
                                {formatMoney(upgrade.cost)}
                              </motion.button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}

              {tab === 'open-new' && (
                <>
                  <div className="mb-4">
                    <label className="text-slate-400 text-sm">Nome do Negócio (opcional)</label>
                    <input
                      type="text"
                      value={newBusinessName}
                      onChange={e => setNewBusinessName(e.target.value)}
                      placeholder="Ex: Minha Hamburgueria"
                      className="w-full bg-slate-800 text-white px-4 py-2 rounded-lg mt-1 outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <p className="text-slate-400 text-sm mb-3">Saldo: {formatMoney(stats.money)}</p>
                  
                  {ALL_BUSINESS_TYPES.map(business => {
                    const canAfford = stats.money >= business.initialInvestment;
                    const [minRev, maxRev] = business.revenueRange;
                    const avgRevenue = Math.floor((minRev + maxRev) / 2 * (1 + revenueBonus));

                    return (
                      <motion.div
                        key={business.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-slate-800/80 rounded-xl p-4 border ${
                          canAfford ? 'border-slate-700' : 'border-red-500/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-4xl">{business.icon}</div>
                          <div className="flex-1">
                            <h3 className="text-white font-bold">{business.name}</h3>
                            <p className="text-slate-400 text-xs">{business.description}</p>
                            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Investimento:</span>
                                <span className="text-orange-400 ml-1">{formatMoney(business.initialInvestment)}</span>
                              </div>
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Risco:</span>
                                <span className="text-yellow-400 ml-1">{business.risk}</span>
                              </div>
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Receita Est.:</span>
                                <span className="text-emerald-400 ml-1">~{formatMoney(avgRevenue)}/m</span>
                              </div>
                              <div className="bg-slate-700/50 px-2 py-1 rounded">
                                <span className="text-slate-400">Despesas:</span>
                                <span className="text-red-400 ml-1">-{formatMoney(business.monthlyExpenses)}/m</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          disabled={!canAfford}
                          onClick={() => handleOpenBusiness(business.id as BusinessType)}
                          className={`w-full mt-3 py-2 rounded-lg font-bold text-sm ${
                            canAfford
                              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {canAfford ? '🏪 Abrir Negócio' : '💸 Sem Dinheiro'}
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
