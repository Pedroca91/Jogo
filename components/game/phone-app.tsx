'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { formatMoney } from '@/lib/game-utils';
import { 
  X, 
  Smartphone, 
  Wallet, 
  PiggyBank, 
  TrendingUp, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight,
  History,
  Plus,
  Minus,
  ChevronRight,
  Building2,
  Coins,
  Home,
  Car,
  Star,
  Store,
} from 'lucide-react';
import { RealEstateApp } from './real-estate-app';
import { CarDealerApp } from './car-dealer-app';
import { BusinessManagerApp } from './business-manager-app';
import { SkillsApp } from './skills-app';
import { TraderApp } from './trader-app';

type PhoneTab = 'home' | 'bank' | 'invest' | 'history';
type InvestType = 'savings' | 'cdb' | 'stocks';

function TabButton({ 
  active, 
  onClick, 
  icon: Icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ElementType; 
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
        active 
          ? 'bg-blue-600 text-white' 
          : 'text-slate-400 hover:bg-slate-700'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs">{label}</span>
    </button>
  );
}

function InvestmentCard({
  type,
  name,
  icon: Icon,
  balance,
  returnRate,
  onInvest,
  onWithdraw,
}: {
  type: InvestType;
  name: string;
  icon: React.ElementType;
  balance: number;
  returnRate: string;
  onInvest: () => void;
  onWithdraw: () => void;
}) {
  return (
    <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-white font-medium text-sm">{name}</p>
            <p className="text-green-400 text-xs">{returnRate}</p>
          </div>
        </div>
        <p className="text-white font-bold">{formatMoney(balance)}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onInvest}
          className="flex-1 bg-green-600 hover:bg-green-500 text-white text-sm py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
        >
          <Plus className="w-4 h-4" /> Investir
        </button>
        <button
          onClick={onWithdraw}
          disabled={balance <= 0}
          className="flex-1 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
        >
          <Minus className="w-4 h-4" /> Resgatar
        </button>
      </div>
    </div>
  );
}

function AmountModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  maxAmount,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  title: string;
  maxAmount: number;
}) {
  const [amount, setAmount] = useState('');
  
  const quickAmounts = [1000, 5000, 10000, 50000];

  const handleConfirm = () => {
    const value = parseInt(amount);
    if (value > 0 && value <= maxAmount) {
      onConfirm(value);
      setAmount('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 z-10"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-slate-800 rounded-2xl p-5 w-full max-w-xs"
        onClick={e => e.stopPropagation()}
      >
        <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
        <p className="text-slate-400 text-sm mb-4">Máximo: {formatMoney(maxAmount)}</p>
        
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Digite o valor"
          className="w-full bg-slate-700 text-white px-4 py-3 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="grid grid-cols-4 gap-2 mb-4">
          {quickAmounts.map(val => (
            <button
              key={val}
              onClick={() => setAmount(String(Math.min(val, maxAmount)))}
              className="bg-slate-700 hover:bg-slate-600 text-white text-xs py-2 rounded-lg transition-colors"
            >
              {val >= 1000 ? `${val/1000}k` : val}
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
          <button
            onClick={handleConfirm}
            disabled={!amount || parseInt(amount) <= 0 || parseInt(amount) > maxAmount}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Confirmar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function PhoneApp({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { 
    stats, 
    investments, 
    transactionHistory, 
    invest, 
    withdraw,
    playerName,
    ownedBusinesses,
    ownedProperties,
    ownedVehicles,
    calculateNetWorth,
  } = useGameStore();
  
  const [activeTab, setActiveTab] = useState<PhoneTab>('home');
  const [amountModal, setAmountModal] = useState<{
    isOpen: boolean;
    type: InvestType;
    action: 'invest' | 'withdraw';
  } | null>(null);

  // App states
  const [showRealEstate, setShowRealEstate] = useState(false);
  const [showCarDealer, setShowCarDealer] = useState(false);
  const [showBusinessManager, setShowBusinessManager] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showTrader, setShowTrader] = useState(false);

  const totalInvested = investments.savings + investments.cdb + investments.stocks;
  const netWorth = calculateNetWorth();

  const handleInvestAction = (type: InvestType, action: 'invest' | 'withdraw') => {
    setAmountModal({ isOpen: true, type, action });
  };

  const handleAmountConfirm = (amount: number) => {
    if (!amountModal) return;
    
    if (amountModal.action === 'invest') {
      invest(amountModal.type, amount);
    } else {
      withdraw(amountModal.type, amount);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="relative bg-slate-900 w-full max-w-sm h-[600px] rounded-[40px] overflow-hidden border-4 border-slate-700 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20" />
            
            {/* Status Bar */}
            <div className="bg-slate-800 px-6 pt-2 pb-1 flex items-center justify-between">
              <span className="text-white text-xs">Banco</span>
              <span className="text-white text-xs">9:41</span>
            </div>

            {/* Content */}
            <div className="h-[calc(100%-120px)] overflow-y-auto">
              {/* Home Tab */}
              {activeTab === 'home' && (
                <div className="p-4">
                  <div className="text-center mb-6">
                    <p className="text-slate-400 text-sm">Olá, {playerName}!</p>
                    <h2 className="text-white text-2xl font-bold mt-1">Seu Banco</h2>
                  </div>

                  {/* Balance Card */}
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 mb-4">
                    <p className="text-blue-200 text-sm mb-1">Saldo Disponível</p>
                    <p className="text-white text-3xl font-bold">{formatMoney(stats.money)}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div>
                        <p className="text-blue-200 text-xs">Investido</p>
                        <p className="text-white font-bold">{formatMoney(totalInvested)}</p>
                      </div>
                      <div className="w-px h-8 bg-blue-400/30" />
                      <div>
                        <p className="text-blue-200 text-xs">Patrimônio</p>
                        <p className="text-white font-bold">{formatMoney(netWorth)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Apps Grid */}
                  <div className="mb-4">
                    <h3 className="text-slate-400 text-xs mb-2 px-1">BANCO</h3>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      <button 
                        onClick={() => setActiveTab('invest')}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                      >
                        <TrendingUp className="w-6 h-6 text-green-400" />
                        <span className="text-white text-[10px]">Investir</span>
                      </button>
                      <button 
                        onClick={() => setShowTrader(true)}
                        className="bg-gradient-to-br from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                      >
                        <BarChart3 className="w-6 h-6 text-white" />
                        <span className="text-white text-[10px] font-bold">Trader</span>
                      </button>
                      <button 
                        onClick={() => setActiveTab('bank')}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                      >
                        <Wallet className="w-6 h-6 text-blue-400" />
                        <span className="text-white text-[10px]">Conta</span>
                      </button>
                      <button 
                        onClick={() => setActiveTab('history')}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                      >
                        <History className="w-6 h-6 text-purple-400" />
                        <span className="text-white text-[10px]">Extrato</span>
                      </button>
                    </div>
                    
                    <h3 className="text-slate-400 text-xs mb-2 px-1">HABILIDADES</h3>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      <button 
                        onClick={() => setShowSkills(true)}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                      >
                        <Star className="w-6 h-6 text-yellow-400" />
                        <span className="text-white text-[10px]">Skills</span>
                      </button>
                    </div>
                    
                    <h3 className="text-slate-400 text-xs mb-2 px-1">COMPRAS</h3>
                    <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => setShowRealEstate(true)}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors relative"
                      >
                        <Home className="w-6 h-6 text-emerald-400" />
                        <span className="text-white text-[10px]">Imóveis</span>
                        {ownedProperties.length > 0 && (
                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-white text-[8px] rounded-full flex items-center justify-center">
                            {ownedProperties.length}
                          </span>
                        )}
                      </button>
                      <button 
                        onClick={() => setShowCarDealer(true)}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors relative"
                      >
                        <Car className="w-6 h-6 text-blue-400" />
                        <span className="text-white text-[10px]">Veículos</span>
                        {ownedVehicles.length > 0 && (
                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-[8px] rounded-full flex items-center justify-center">
                            {ownedVehicles.length}
                          </span>
                        )}
                      </button>
                      <button 
                        onClick={() => setShowBusinessManager(true)}
                        className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl flex flex-col items-center gap-1 transition-colors relative"
                      >
                        <Store className="w-6 h-6 text-orange-400" />
                        <span className="text-white text-[10px]">Negócios</span>
                        {ownedBusinesses.length > 0 && (
                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[8px] rounded-full flex items-center justify-center">
                            {ownedBusinesses.length}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-white font-bold">Últimas Transações</h3>
                      <button 
                        onClick={() => setActiveTab('history')}
                        className="text-blue-400 text-xs flex items-center gap-1"
                      >
                        Ver todas <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                    {transactionHistory.length === 0 ? (
                      <p className="text-slate-500 text-sm text-center py-4">Nenhuma transação</p>
                    ) : (
                      <div className="space-y-2">
                        {transactionHistory.slice(0, 3).map(tx => (
                          <div key={tx.id} className="flex items-center justify-between py-2 border-b border-slate-700 last:border-0">
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                tx.type === 'income' || tx.type === 'reward' 
                                  ? 'bg-green-500/20' 
                                  : 'bg-red-500/20'
                              }`}>
                                {tx.type === 'income' || tx.type === 'reward' ? (
                                  <ArrowDownRight className="w-4 h-4 text-green-400" />
                                ) : (
                                  <ArrowUpRight className="w-4 h-4 text-red-400" />
                                )}
                              </div>
                              <div>
                                <p className="text-white text-sm">{tx.description}</p>
                                <p className="text-slate-500 text-xs">{tx.date}</p>
                              </div>
                            </div>
                            <p className={`font-bold ${
                              tx.amount >= 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {tx.amount >= 0 ? '+' : ''}{formatMoney(tx.amount)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Bank Tab */}
              {activeTab === 'bank' && (
                <div className="p-4">
                  <h2 className="text-white text-xl font-bold mb-4">Conta Corrente</h2>
                  
                  <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-5 mb-4">
                    <p className="text-slate-400 text-sm mb-1">Saldo em Conta</p>
                    <p className="text-white text-3xl font-bold">{formatMoney(stats.money)}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-slate-800/50 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-blue-400" />
                        <span className="text-white">Agência</span>
                      </div>
                      <span className="text-slate-400">0001</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Coins className="w-5 h-5 text-yellow-400" />
                        <span className="text-white">Conta</span>
                      </div>
                      <span className="text-slate-400">12345-6</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Invest Tab */}
              {activeTab === 'invest' && (
                <div className="p-4">
                  <h2 className="text-white text-xl font-bold mb-2">Investimentos</h2>
                  <p className="text-slate-400 text-sm mb-4">Total investido: {formatMoney(totalInvested)}</p>
                  
                  <div className="space-y-3">
                    <InvestmentCard
                      type="savings"
                      name="Poupança"
                      icon={PiggyBank}
                      balance={investments.savings}
                      returnRate="+0.5% a.m."
                      onInvest={() => handleInvestAction('savings', 'invest')}
                      onWithdraw={() => handleInvestAction('savings', 'withdraw')}
                    />
                    <InvestmentCard
                      type="cdb"
                      name="CDB"
                      icon={Building2}
                      balance={investments.cdb}
                      returnRate="+1.0% a.m."
                      onInvest={() => handleInvestAction('cdb', 'invest')}
                      onWithdraw={() => handleInvestAction('cdb', 'withdraw')}
                    />
                    <InvestmentCard
                      type="stocks"
                      name="Ações"
                      icon={BarChart3}
                      balance={investments.stocks}
                      returnRate="Variável"
                      onInvest={() => handleInvestAction('stocks', 'invest')}
                      onWithdraw={() => handleInvestAction('stocks', 'withdraw')}
                    />
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="p-4">
                  <h2 className="text-white text-xl font-bold mb-4">Histórico</h2>
                  
                  {transactionHistory.length === 0 ? (
                    <div className="text-center py-12">
                      <History className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                      <p className="text-slate-500">Nenhuma transação registrada</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {transactionHistory.map(tx => (
                        <div key={tx.id} className="bg-slate-800/50 rounded-xl p-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              tx.type === 'income' || tx.type === 'reward' 
                                ? 'bg-green-500/20' 
                                : tx.type === 'investment'
                                  ? 'bg-blue-500/20'
                                  : 'bg-red-500/20'
                            }`}>
                              {tx.type === 'income' || tx.type === 'reward' ? (
                                <ArrowDownRight className="w-5 h-5 text-green-400" />
                              ) : tx.type === 'investment' ? (
                                <TrendingUp className="w-5 h-5 text-blue-400" />
                              ) : (
                                <ArrowUpRight className="w-5 h-5 text-red-400" />
                              )}
                            </div>
                            <div>
                              <p className="text-white text-sm font-medium">{tx.description}</p>
                              <p className="text-slate-500 text-xs">{tx.date} • {tx.category}</p>
                            </div>
                          </div>
                          <p className={`font-bold ${
                            tx.amount >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {tx.amount >= 0 ? '+' : ''}{formatMoney(tx.amount)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="absolute bottom-0 left-0 right-0 bg-slate-800 p-2 flex justify-around border-t border-slate-700">
              <TabButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={Smartphone} label="Início" />
              <TabButton active={activeTab === 'bank'} onClick={() => setActiveTab('bank')} icon={Wallet} label="Conta" />
              <TabButton active={activeTab === 'invest'} onClick={() => setActiveTab('invest')} icon={TrendingUp} label="Investir" />
              <TabButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={History} label="Extrato" />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-10 right-4 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center z-30"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Amount Modal */}
            {amountModal && (
              <AmountModal
                isOpen={amountModal.isOpen}
                onClose={() => setAmountModal(null)}
                onConfirm={handleAmountConfirm}
                title={amountModal.action === 'invest' ? 'Quanto investir?' : 'Quanto resgatar?'}
                maxAmount={
                  amountModal.action === 'invest' 
                    ? stats.money 
                    : investments[amountModal.type]
                }
              />
            )}
          </motion.div>

          {/* Sub Apps */}
          <RealEstateApp isOpen={showRealEstate} onClose={() => setShowRealEstate(false)} />
          <CarDealerApp isOpen={showCarDealer} onClose={() => setShowCarDealer(false)} />
          <BusinessManagerApp isOpen={showBusinessManager} onClose={() => setShowBusinessManager(false)} />
          <SkillsApp isOpen={showSkills} onClose={() => setShowSkills(false)} />
          <TraderApp isOpen={showTrader} onClose={() => setShowTrader(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
