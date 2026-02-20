'use client';

import { useGameStore } from '@/lib/game-store';
import { formatMoney } from '@/lib/game-utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Smartphone, User } from 'lucide-react';
import { MissionsPanel, MissionsBadge } from './missions-panel';
import { PhoneApp } from './phone-app';
import { AddResourceModal } from './add-resource-modal';
import { CharacterEditor } from './character-editor';

type ResourceType = 'money' | 'health' | 'reputation';

export function GameHUD() {
  const { 
    stats, 
    currentTurn, 
    chosenRoute, 
    academicData, 
    businessData, 
    playerName,
    investments,
    addMoney,
    addHealth,
    addReputation,
  } = useGameStore();
  
  const [showMenu, setShowMenu] = useState(false);
  const [showMissions, setShowMissions] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [showCharacterEditor, setShowCharacterEditor] = useState(false);
  const [resourceModal, setResourceModal] = useState<{ isOpen: boolean; type: ResourceType } | null>(null);

  const age = Math.floor(stats.age);
  const yearsLeft = Math.max(0, 82 - age);

  // Determine current date based on turns
  const startYear = 2026;
  const currentMonth = (currentTurn % 12) + 1;
  const currentYear = startYear + Math.floor(currentTurn / 12);
  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  // Calculate income and expenses
  const income = chosenRoute === 'academic' ? 3000 : (businessData?.monthlyRevenue || 0);
  const expenses = chosenRoute === 'academic' ? 1700 : (businessData?.monthlyExpenses || 0) + 1500;

  const handleAddResource = (type: ResourceType, amount: number) => {
    if (type === 'money') addMoney(amount);
    else if (type === 'health') addHealth(amount);
    else if (type === 'reputation') addReputation(amount);
  };

  return (
    <>
      {/* Top Stats Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-900/95 to-slate-900/80 backdrop-blur-sm">
        {/* Main Stats Row */}
        <div className="flex items-center justify-between px-2 py-2">
          {/* Health */}
          <div className="flex items-center gap-1">
            <div className="relative w-6 h-6">
              <div className="w-6 h-6 bg-red-500 rounded-sm flex items-center justify-center">
                <span className="text-white text-xs">❤️</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="w-16 h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-600 to-red-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.mentalHealth}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-[10px] text-red-400 font-bold">{stats.mentalHealth}%</span>
            </div>
            <button 
              onClick={() => setResourceModal({ isOpen: true, type: 'health' })}
              className="w-5 h-5 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg transition-colors"
            >
              +
            </button>
          </div>

          {/* Happiness/Reputation */}
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-yellow-500 rounded-sm flex items-center justify-center">
              <span className="text-white text-xs">😊</span>
            </div>
            <div className="flex flex-col">
              <div className="w-16 h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.reputation}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-[10px] text-yellow-400 font-bold">{stats.reputation}%</span>
            </div>
            <button 
              onClick={() => setResourceModal({ isOpen: true, type: 'reputation' })}
              className="w-5 h-5 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg transition-colors"
            >
              +
            </button>
          </div>

          {/* Money */}
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-green-500 rounded-sm flex items-center justify-center">
              <span className="text-white text-xs">💰</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-green-400 font-bold">{formatMoney(stats.money)}</span>
            </div>
            <button 
              onClick={() => setResourceModal({ isOpen: true, type: 'money' })}
              className="w-5 h-5 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg transition-colors"
            >
              +
            </button>
          </div>

          {/* Date */}
          <div className="flex items-center gap-1 bg-blue-600/80 px-2 py-1 rounded-lg">
            <span className="text-white text-xs">📅</span>
            <span className="text-white text-xs font-bold">{monthNames[currentMonth - 1]} {currentYear}</span>
          </div>

          {/* Menu Button */}
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded flex items-center justify-center transition-colors"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Character Info Bar */}
        <div className="flex items-center justify-between px-3 py-1 bg-gradient-to-r from-teal-600 to-cyan-600">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowCharacterEditor(true)}
              className="flex items-center gap-2 hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
            >
              <User className="w-4 h-4 text-cyan-200" />
              <span className="text-white font-bold text-sm">{playerName}</span>
            </button>
            <span className="text-cyan-200 text-xs">{age} anos</span>
            <span className="text-cyan-200 text-xs">• {yearsLeft} anos restantes</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Phone Button */}
            <button
              onClick={() => setShowPhone(true)}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg transition-colors"
            >
              <Smartphone className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-bold">Banco</span>
            </button>
            {/* Missions Badge */}
            <MissionsBadge onClick={() => setShowMissions(true)} />
          </div>
        </div>

        {/* Income/Expenses Bar */}
        <div className="flex items-center justify-between px-3 py-1 bg-slate-800/90">
          <div className="flex items-center gap-1">
            <span className="text-green-400 text-xs">💵 Renda:</span>
            <span className="text-green-400 text-xs font-bold">+ {formatMoney(income)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-red-400 text-xs">📉 Despesas:</span>
            <span className="text-red-400 text-xs font-bold">- {formatMoney(expenses)}</span>
          </div>
        </div>
      </div>

      {/* Menu Overlay */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center"
            onClick={() => setShowMenu(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-800 rounded-2xl p-6 w-[90%] max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Menu</h2>
                <button onClick={() => setShowMenu(false)}>
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => { setShowMenu(false); setShowCharacterEditor(true); }}
                  className="w-full bg-slate-700 hover:bg-slate-600 rounded-xl p-4 text-left transition-colors"
                >
                  <h3 className="text-white font-bold mb-1">👤 Editar Personagem</h3>
                  <p className="text-sm text-gray-400">Altere nome, cabelo, barba e roupas</p>
                </button>

                <button
                  onClick={() => { setShowMenu(false); setShowPhone(true); }}
                  className="w-full bg-slate-700 hover:bg-slate-600 rounded-xl p-4 text-left transition-colors"
                >
                  <h3 className="text-white font-bold mb-1">📱 Abrir Banco</h3>
                  <p className="text-sm text-gray-400">Ver saldo, investir e histórico</p>
                </button>

                <div className="bg-slate-700 rounded-xl p-4">
                  <h3 className="text-white font-bold mb-2">📊 Status</h3>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>Rota: {chosenRoute === 'academic' ? '🎓 Acadêmica' : '💼 Empreendedor'}</p>
                    {chosenRoute === 'academic' && academicData && (
                      <>
                        <p>Curso: {academicData.course}</p>
                        <p>Semestre: {academicData.currentSemester}</p>
                      </>
                    )}
                    {chosenRoute === 'entrepreneur' && businessData && (
                      <>
                        <p>Negócio: {businessData.type}</p>
                        <p>Funcionários: {businessData.employees}</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-slate-700 rounded-xl p-4">
                  <h3 className="text-white font-bold mb-2">🏦 Finanças</h3>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>Saldo: {formatMoney(stats.money)}</p>
                    <p>Poupança: {formatMoney(investments.savings)}</p>
                    <p>CDB: {formatMoney(investments.cdb)}</p>
                    <p>Ações: {formatMoney(investments.stocks)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phone App */}
      <PhoneApp isOpen={showPhone} onClose={() => setShowPhone(false)} />

      {/* Missions Panel */}
      <MissionsPanel isOpen={showMissions} onClose={() => setShowMissions(false)} />

      {/* Character Editor */}
      <CharacterEditor isOpen={showCharacterEditor} onClose={() => setShowCharacterEditor(false)} />

      {/* Add Resource Modal */}
      {resourceModal && (
        <AddResourceModal
          isOpen={resourceModal.isOpen}
          type={resourceModal.type}
          onClose={() => setResourceModal(null)}
          onConfirm={(amount) => handleAddResource(resourceModal.type, amount)}
        />
      )}
    </>
  );
}
