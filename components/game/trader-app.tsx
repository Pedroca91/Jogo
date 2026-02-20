'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { formatMoney } from '@/lib/game-utils';
import {
  X,
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  DollarSign,
  AlertTriangle,
  Trophy,
  Flame,
} from 'lucide-react';

interface TraderAppProps {
  isOpen: boolean;
  onClose: () => void;
}

type TradeAsset = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  volatility: 'low' | 'medium' | 'high';
  icon: string;
};

const ASSETS: TradeAsset[] = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', price: 250000, change: 0, volatility: 'high', icon: '₿' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', price: 15000, change: 0, volatility: 'high', icon: 'Ξ' },
  { id: 'dolar', name: 'Dólar', symbol: 'USD', price: 5.2, change: 0, volatility: 'low', icon: '$' },
  { id: 'ouro', name: 'Ouro', symbol: 'GOLD', price: 350, change: 0, volatility: 'medium', icon: '🥇' },
  { id: 'petroleo', name: 'Petróleo', symbol: 'OIL', price: 85, change: 0, volatility: 'medium', icon: '🛢️' },
  { id: 'acoes_tech', name: 'Tech Stocks', symbol: 'TECH', price: 520, change: 0, volatility: 'high', icon: '📊' },
];

export function TraderApp({ isOpen, onClose }: TraderAppProps) {
  const { stats, addTransaction, skills, updateStats } = useGameStore();
  const [assets, setAssets] = useState<TradeAsset[]>(ASSETS);
  const [selectedAsset, setSelectedAsset] = useState<TradeAsset | null>(null);
  const [tradeAmount, setTradeAmount] = useState('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [position, setPosition] = useState<{ asset: TradeAsset; amount: number; buyPrice: number } | null>(null);
  const [lastTradeResult, setLastTradeResult] = useState<{ profit: number; won: boolean } | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [isTrading, setIsTrading] = useState(false);
  const [streak, setStreak] = useState(0);

  const luckSkill = skills.find(s => s.id === 'luck');
  const luckBonus = luckSkill ? luckSkill.level * 0.02 : 0; // 2% better odds per luck level

  // Simulate price changes
  useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => {
        const volatilityFactor = asset.volatility === 'high' ? 0.05 : asset.volatility === 'medium' ? 0.02 : 0.005;
        const change = (Math.random() - 0.5) * 2 * volatilityFactor * 100;
        const newPrice = asset.price * (1 + change / 100);
        return {
          ...asset,
          price: Math.max(asset.price * 0.5, newPrice), // Prevent going too low
          change: change,
        };
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [isOpen]);

  // Trade countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && isTrading && position) {
      completeTrade();
    }
  }, [countdown, isTrading]);

  const getVolatilityColor = (v: string) => {
    switch (v) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  const startTrade = () => {
    if (!selectedAsset || !tradeAmount) return;
    const amount = parseInt(tradeAmount);
    if (amount > stats.money || amount < 100) return;

    // Deduct money
    updateStats({
      money: stats.money - amount,
    });

    addTransaction({
      type: 'expense',
      amount: -amount,
      description: `Trade ${selectedAsset.symbol} - ${tradeType === 'buy' ? 'Compra' : 'Venda'}`,
      category: 'trader',
    });

    setPosition({
      asset: selectedAsset,
      amount,
      buyPrice: selectedAsset.price,
    });
    setIsTrading(true);
    setCountdown(5); // 5 second trade
    setLastTradeResult(null);
  };

  const completeTrade = () => {
    if (!position) return;
    
    const currentAsset = assets.find(a => a.id === position.asset.id);
    if (!currentAsset) return;

    const priceChange = (currentAsset.price - position.buyPrice) / position.buyPrice;
    let won = false;

    if (tradeType === 'buy') {
      // Buy = profit if price went up
      won = priceChange > 0;
    } else {
      // Sell = profit if price went down
      won = priceChange < 0;
    }

    // Apply luck bonus - more likely to win
    if (!won && Math.random() < luckBonus) {
      won = true; // Lucky save!
    }

    // Calculate profit/loss based on volatility
    const volatilityMultiplier = position.asset.volatility === 'high' ? 2.5 : position.asset.volatility === 'medium' ? 1.5 : 1.2;
    let profit: number;

    if (won) {
      // Win: get back your amount + profit (20-100% based on volatility)
      const profitPercent = 0.2 + Math.random() * 0.3 * volatilityMultiplier;
      profit = Math.floor(position.amount * (1 + profitPercent));
      setStreak(prev => prev + 1);
    } else {
      // Lose: lose 50-80% of your amount
      const lossPercent = 0.5 + Math.random() * 0.3;
      profit = Math.floor(position.amount * (1 - lossPercent));
      setStreak(0);
    }

    // Streak bonus
    if (won && streak >= 3) {
      profit = Math.floor(profit * 1.2); // 20% bonus for streak
    }

    // Add money back - get fresh state to avoid stale value issues
    const currentMoney = useGameStore.getState().stats.money;
    useGameStore.getState().updateStats({
      money: currentMoney + profit,
    });

    addTransaction({
      type: won ? 'income' : 'expense',
      amount: profit - position.amount,
      description: won ? `Lucro Trade ${position.asset.symbol}` : `Perda Trade ${position.asset.symbol}`,
      category: 'trader',
    });

    setLastTradeResult({ profit: profit - position.amount, won });
    setIsTrading(false);
    setPosition(null);
    setTradeAmount('');
  };

  const quickAmounts = [500, 1000, 5000, 10000, 50000];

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
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-white" />
                  <h2 className="text-white text-xl font-bold">Trader Pro</h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex justify-between mt-2">
                <div>
                  <span className="text-purple-200 text-sm">Saldo:</span>
                  <span className="text-white font-bold ml-2">{formatMoney(stats.money)}</span>
                </div>
                {streak > 0 && (
                  <div className="flex items-center gap-1 bg-orange-500/30 px-2 py-1 rounded-full">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="text-orange-300 text-sm font-bold">{streak}x</span>
                  </div>
                )}
              </div>
              {luckBonus > 0 && (
                <p className="text-purple-200 text-xs mt-1">🍀 Sorte +{(luckBonus * 100).toFixed(0)}% chance de ganhar</p>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* Last trade result */}
              {lastTradeResult && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`p-4 rounded-xl mb-4 ${lastTradeResult.won ? 'bg-green-900/50 border border-green-500' : 'bg-red-900/50 border border-red-500'}`}
                >
                  <div className="flex items-center gap-2">
                    {lastTradeResult.won ? (
                      <Trophy className="w-6 h-6 text-green-400" />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-red-400" />
                    )}
                    <div>
                      <p className={`font-bold ${lastTradeResult.won ? 'text-green-400' : 'text-red-400'}`}>
                        {lastTradeResult.won ? 'VOCÊ GANHOU!' : 'VOCÊ PERDEU!'}
                      </p>
                      <p className="text-white text-sm">
                        {lastTradeResult.profit > 0 ? '+' : ''}{formatMoney(lastTradeResult.profit)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Active trade */}
              {isTrading && position && (
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500 rounded-xl p-4 mb-4"
                >
                  <div className="text-center">
                    <p className="text-purple-200 text-sm">Trade em andamento...</p>
                    <p className="text-4xl font-bold text-white my-2">{countdown}s</p>
                    <p className="text-white">
                      {position.asset.icon} {position.asset.symbol} - {formatMoney(position.amount)}
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      {tradeType === 'buy' ? (
                        <><TrendingUp className="w-5 h-5 text-green-400" /> <span className="text-green-400">Apostando na ALTA</span></>
                      ) : (
                        <><TrendingDown className="w-5 h-5 text-red-400" /> <span className="text-red-400">Apostando na BAIXA</span></>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Asset list */}
              {!isTrading && (
                <>
                  <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    Ativos para Trading
                  </h3>
                  <div className="space-y-2 mb-4">
                    {assets.map(asset => (
                      <motion.button
                        key={asset.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedAsset(asset)}
                        className={`w-full p-3 rounded-xl flex items-center justify-between transition-all ${
                          selectedAsset?.id === asset.id
                            ? 'bg-purple-600 border-2 border-purple-400'
                            : 'bg-slate-800 border border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{asset.icon}</span>
                          <div className="text-left">
                            <p className="text-white font-medium">{asset.name}</p>
                            <p className="text-slate-400 text-xs">{asset.symbol} • <span className={getVolatilityColor(asset.volatility)}>Risco {asset.volatility === 'high' ? 'Alto' : asset.volatility === 'medium' ? 'Médio' : 'Baixo'}</span></p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-bold">R$ {asset.price.toFixed(2)}</p>
                          <p className={`text-xs ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)}%
                          </p>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Trade form */}
                  {selectedAsset && (
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{selectedAsset.icon}</span>
                        <p className="text-white font-bold">{selectedAsset.name}</p>
                      </div>

                      {/* Trade type */}
                      <div className="flex gap-2 mb-3">
                        <button
                          onClick={() => setTradeType('buy')}
                          className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                            tradeType === 'buy'
                              ? 'bg-green-600 text-white'
                              : 'bg-slate-700 text-slate-400'
                          }`}
                        >
                          <TrendingUp className="w-4 h-4 inline mr-1" />
                          ALTA
                        </button>
                        <button
                          onClick={() => setTradeType('sell')}
                          className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                            tradeType === 'sell'
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-700 text-slate-400'
                          }`}
                        >
                          <TrendingDown className="w-4 h-4 inline mr-1" />
                          BAIXA
                        </button>
                      </div>

                      {/* Amount */}
                      <div className="mb-3">
                        <label className="text-slate-400 text-sm">Valor do Trade</label>
                        <div className="relative mt-1">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="number"
                            value={tradeAmount}
                            onChange={e => setTradeAmount(e.target.value)}
                            placeholder="0"
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 pl-10 pr-4 text-white text-lg"
                          />
                        </div>
                      </div>

                      {/* Quick amounts */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {quickAmounts.filter(a => a <= stats.money).map(amount => (
                          <button
                            key={amount}
                            onClick={() => setTradeAmount(amount.toString())}
                            className="bg-slate-700 hover:bg-slate-600 text-white text-sm px-3 py-1 rounded-lg"
                          >
                            {formatMoney(amount)}
                          </button>
                        ))}
                        <button
                          onClick={() => setTradeAmount(Math.floor(stats.money).toString())}
                          className="bg-purple-700 hover:bg-purple-600 text-white text-sm px-3 py-1 rounded-lg"
                        >
                          ALL IN
                        </button>
                      </div>

                      {/* Warning */}
                      <div className="flex items-start gap-2 bg-yellow-900/30 border border-yellow-700 rounded-lg p-3 mb-4">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <p className="text-yellow-200 text-xs">
                          Trading é arriscado! Você pode perder até 80% do valor investido. Quanto maior o risco, maior o retorno potencial.
                        </p>
                      </div>

                      {/* Trade button */}
                      <button
                        onClick={startTrade}
                        disabled={!tradeAmount || parseInt(tradeAmount) > stats.money || parseInt(tradeAmount) < 100}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                      >
                        <Clock className="w-5 h-5" />
                        INICIAR TRADE (5s)
                      </button>
                    </div>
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
