'use client';

import { useGameStore } from '@/lib/game-store';
import { formatMoney } from '@/lib/game-utils';
import { X, Building, Newspaper, User, TrendingUp, Briefcase, Heart } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PhoneMenuProps {
  onClose: () => void;
}

type Tab = 'banco' | 'noticias' | 'status';

export function PhoneMenu({ onClose }: PhoneMenuProps) {
  const [activeTab, setActiveTab] = useState<Tab>('banco');
  const state = useGameStore();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl w-full max-w-md shadow-2xl border border-slate-700 overflow-hidden"
      >
        {/* Header do Celular */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-bold text-xl">Celular</h2>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-4">
            <TabButton
              active={activeTab === 'banco'}
              onClick={() => setActiveTab('banco')}
              icon={<Building className="w-4 h-4" />}
              label="Banco"
            />
            <TabButton
              active={activeTab === 'noticias'}
              onClick={() => setActiveTab('noticias')}
              icon={<Newspaper className="w-4 h-4" />}
              label="Notícias"
            />
            <TabButton
              active={activeTab === 'status'}
              onClick={() => setActiveTab('status')}
              icon={<User className="w-4 h-4" />}
              label="Status"
            />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-4 max-h-[500px] overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'banco' && <BancoTab key="banco" state={state} />}
            {activeTab === 'noticias' && <NoticiasTab key="noticias" state={state} />}
            {activeTab === 'status' && <StatusTab key="status" state={state} />}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
        active
          ? 'bg-white text-blue-600 shadow-lg'
          : 'bg-white/10 text-white/70 hover:bg-white/20'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function BancoTab({ state }: { state: any }) {
  const totalInvestments = (state?.investments?.savings ?? 0) + 
    (state?.investments?.cdb ?? 0) + 
    (state?.investments?.stocks ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-4"
    >
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-4 text-white">
        <p className="text-sm opacity-80">Saldo em Conta</p>
        <p className="text-3xl font-bold mt-1">{formatMoney(state?.stats?.money ?? 0)}</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-slate-300 font-semibold flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Investimentos
        </h3>
        
        <InfoCard label="Poupança" value={formatMoney(state?.investments?.savings ?? 0)} subtext="0.5% a.m." />
        <InfoCard label="CDB" value={formatMoney(state?.investments?.cdb ?? 0)} subtext="0.8% a.m." />
        <InfoCard label="Ações" value={formatMoney(state?.investments?.stocks ?? 0)} subtext="Variável" />
        
        <div className="bg-slate-700/50 rounded-lg p-3 mt-2">
          <p className="text-slate-400 text-sm">Total Investido</p>
          <p className="text-white font-bold text-lg">{formatMoney(totalInvestments)}</p>
        </div>
      </div>
    </motion.div>
  );
}

function NoticiasTab({ state }: { state: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-3"
    >
      <div className="bg-slate-700/50 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Newspaper className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-white font-semibold">Economia Brasileira</h4>
            <p className="text-slate-400 text-sm mt-1">
              Mercado apresenta estabilidade. Bom momento para investimentos de baixo risco.
            </p>
            <p className="text-slate-500 text-xs mt-2">Turno {state?.currentTurn ?? 0}</p>
          </div>
        </div>
      </div>

      {state?.business && (
        <div className="bg-slate-700/50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-white font-semibold">Seu Negócio</h4>
              <p className="text-slate-400 text-sm mt-1">
                {state.business.name} está operando. Continue monitorando as finanças.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-slate-500 text-sm py-8">
        <Newspaper className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>Mais notícias em breve...</p>
      </div>
    </motion.div>
  );
}

function StatusTab({ state }: { state: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-4"
    >
      {/* Relacionamento */}
      <div className="space-y-2">
        <h3 className="text-slate-300 font-semibold flex items-center gap-2">
          <Heart className="w-4 h-4" />
          Relacionamento
        </h3>
        {state?.relationship?.hasPartner ? (
          <InfoCard 
            label={state.relationship.isMarried ? 'Cônjuge' : 'Parceiro(a)'} 
            value={state.relationship.partnerName ?? 'Alguém especial'}
            subtext={`${state.relationship.relationshipYears.toFixed(1)} anos juntos`}
          />
        ) : (
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-sm">Solteiro(a)</p>
          </div>
        )}
      </div>

      {/* Trabalho/Negócio */}
      <div className="space-y-2">
        <h3 className="text-slate-300 font-semibold flex items-center gap-2">
          <Briefcase className="w-4 h-4" />
          {state?.business ? 'Negócio' : 'Trabalho'}
        </h3>
        {state?.business ? (
          <>
            <InfoCard label="Tipo" value={state.business.name ?? 'Meu Negócio'} />
            <InfoCard label="Receita Mensal" value={formatMoney(state.business.revenue ?? 0)} />
            <InfoCard label="Despesas Mensais" value={formatMoney(state.business.expenses ?? 0)} />
            <InfoCard label="Funcionários" value={`${state.business.employees ?? 0}`} />
          </>
        ) : state?.finances?.hasJob ? (
          <>
            <InfoCard label="Cargo" value={state.finances.jobTitle ?? 'Empregado'} />
            <InfoCard label="Salário" value={formatMoney(state.finances.salary ?? 0)} />
          </>
        ) : (
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-sm">Desempregado</p>
          </div>
        )}
      </div>

      {/* Educação */}
      {state?.academic && (
        <div className="space-y-2">
          <h3 className="text-slate-300 font-semibold flex items-center gap-2">
            <User className="w-4 h-4" />
            Educação
          </h3>
          <InfoCard label="Curso" value={state.academic.course ?? 'N/A'} />
          <InfoCard label="Semestre" value={`${state.academic.semester ?? 0}º`} />
          <InfoCard label="Média" value={state.academic.gradeAverage?.toFixed(1) ?? 'N/A'} />
          {state.academic.graduated && (
            <div className="bg-green-600/20 rounded-lg p-3 text-center border border-green-500/30">
              <p className="text-green-400 font-semibold">✅ Formado!</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

function InfoCard({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <div className="bg-slate-700/50 rounded-lg p-3">
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white font-semibold">{value}</p>
      {subtext && <p className="text-slate-500 text-xs mt-1">{subtext}</p>}
    </div>
  );
}
