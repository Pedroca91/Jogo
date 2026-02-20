'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { 
  X, 
  User, 
  Scissors, 
  Palette,
  Shirt,
  Check,
} from 'lucide-react';
import { 
  HairStyle, 
  HairColor, 
  BeardStyle, 
  ClothingStyle,
  CharacterAppearance,
} from '@/lib/game-types';
import { CharacterAvatar } from './character-avatar';

interface CharacterEditorProps {
  isOpen: boolean;
  onClose: () => void;
  isInitialSetup?: boolean;
  onComplete?: () => void;
}

type EditorTab = 'hair' | 'beard' | 'clothes' | 'skin';

const HAIR_STYLES: { id: HairStyle; label: string; emoji: string }[] = [
  { id: 'curto', label: 'Curto', emoji: '👦' },
  { id: 'medio', label: 'Médio', emoji: '👱' },
  { id: 'longo', label: 'Longo', emoji: '🧔' },
  { id: 'careca', label: 'Careca', emoji: '👨‍🦲' },
];

const HAIR_COLORS: { id: HairColor; label: string; color: string }[] = [
  { id: 'preto', label: 'Preto', color: '#1a1a1a' },
  { id: 'castanho', label: 'Castanho', color: '#5c4033' },
  { id: 'loiro', label: 'Loiro', color: '#d4a017' },
  { id: 'ruivo', label: 'Ruivo', color: '#b7410e' },
  { id: 'grisalho', label: 'Grisalho', color: '#808080' },
];

const BEARD_STYLES: { id: BeardStyle; label: string; emoji: string }[] = [
  { id: 'sem', label: 'Sem Barba', emoji: '😐' },
  { id: 'cavanhaque', label: 'Cavanhaque', emoji: '🧔' },
  { id: 'barba_curta', label: 'Barba Curta', emoji: '🧔' },
  { id: 'barba_longa', label: 'Barba Longa', emoji: '🧔‍♂️' },
];

const CLOTHING_STYLES: { id: ClothingStyle; label: string; emoji: string }[] = [
  { id: 'casual', label: 'Casual', emoji: '👕' },
  { id: 'formal', label: 'Formal', emoji: '👔' },
  { id: 'esportivo', label: 'Esportivo', emoji: '🥋' },
  { id: 'social', label: 'Social', emoji: '👜' },
];

const SKIN_TONES = [
  { id: 1, color: '#f8d5c2' },
  { id: 2, color: '#e8beac' },
  { id: 3, color: '#c9a687' },
  { id: 4, color: '#8d5524' },
  { id: 5, color: '#5c3d2e' },
];

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative p-3 rounded-xl border-2 transition-all ${
        selected
          ? 'bg-blue-600/30 border-blue-500 shadow-lg shadow-blue-500/20'
          : 'bg-slate-700/50 border-slate-600 hover:border-slate-500'
      }`}
    >
      {selected && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
          <Check className="w-3 h-3 text-white" />
        </div>
      )}
      {children}
    </motion.button>
  );
}

function CharacterPreview({ appearance, name }: { appearance: CharacterAppearance; name: string }) {
  return (
    <div className="flex flex-col items-center">
      {/* Character Avatar */}
      <div className="relative bg-gradient-to-b from-sky-400 to-sky-200 rounded-2xl p-2 shadow-lg">
        <CharacterAvatar appearance={appearance} size="small" animated={false} />
      </div>
      
      {/* Character Info */}
      <p className="text-white font-bold text-lg mt-2">{name}</p>
      <div className="flex items-center gap-2 mt-1 text-sm text-slate-400">
        <span>{HAIR_STYLES.find(h => h.id === appearance.hairStyle)?.label}</span>
        <span>•</span>
        <span>{CLOTHING_STYLES.find(c => c.id === appearance.clothingStyle)?.label}</span>
      </div>
    </div>
  );
}

export function CharacterEditor({ isOpen, onClose, isInitialSetup, onComplete }: CharacterEditorProps) {
  const { playerName, characterAppearance, setPlayerName, setCharacterAppearance } = useGameStore();
  const [activeTab, setActiveTab] = useState<EditorTab>('hair');
  const [tempName, setTempName] = useState(playerName);
  const [tempAppearance, setTempAppearance] = useState<CharacterAppearance>(characterAppearance);

  const handleSave = () => {
    setPlayerName(tempName || 'João');
    setCharacterAppearance(tempAppearance);
    if (onComplete) {
      onComplete();
    } else {
      onClose();
    }
  };

  const tabs: { id: EditorTab; label: string; icon: React.ElementType }[] = [
    { id: 'hair', label: 'Cabelo', icon: Scissors },
    { id: 'beard', label: 'Barba', icon: User },
    { id: 'clothes', label: 'Roupa', icon: Shirt },
    { id: 'skin', label: 'Pele', icon: Palette },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={!isInitialSetup ? onClose : undefined}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="relative bg-slate-900 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-white text-xl font-bold">
                  {isInitialSetup ? 'Crie Seu Personagem' : 'Editar Personagem'}
                </h2>
                {!isInitialSetup && (
                  <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <X className="w-5 h-5 text-white" />
                  </button>
                )}
              </div>
            </div>

            {/* Name Input */}
            <div className="p-4 bg-slate-800/50">
              <label className="text-slate-400 text-sm block mb-2">Nome do Personagem</label>
              <input
                type="text"
                value={tempName}
                onChange={e => setTempName(e.target.value)}
                placeholder="Digite seu nome"
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                maxLength={20}
              />
            </div>

            {/* Preview */}
            <div className="p-4">
              <CharacterPreview appearance={tempAppearance} name={tempName || 'João'} />
            </div>

            {/* Tabs */}
            <div className="flex px-4 gap-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="text-xs">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-4 min-h-[200px]">
              {activeTab === 'hair' && (
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Estilo</p>
                    <div className="grid grid-cols-4 gap-2">
                      {HAIR_STYLES.map(style => (
                        <OptionButton
                          key={style.id}
                          selected={tempAppearance.hairStyle === style.id}
                          onClick={() => setTempAppearance({ ...tempAppearance, hairStyle: style.id })}
                        >
                          <span className="text-2xl block mb-1">{style.emoji}</span>
                          <span className="text-white text-xs">{style.label}</span>
                        </OptionButton>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Cor</p>
                    <div className="flex gap-2">
                      {HAIR_COLORS.map(color => (
                        <OptionButton
                          key={color.id}
                          selected={tempAppearance.hairColor === color.id}
                          onClick={() => setTempAppearance({ ...tempAppearance, hairColor: color.id })}
                        >
                          <div 
                            className="w-8 h-8 rounded-full mx-auto" 
                            style={{ backgroundColor: color.color }} 
                          />
                          <span className="text-white text-xs mt-1 block">{color.label}</span>
                        </OptionButton>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'beard' && (
                <div>
                  <p className="text-slate-400 text-sm mb-2">Estilo de Barba</p>
                  <div className="grid grid-cols-2 gap-2">
                    {BEARD_STYLES.map(style => (
                      <OptionButton
                        key={style.id}
                        selected={tempAppearance.beardStyle === style.id}
                        onClick={() => setTempAppearance({ ...tempAppearance, beardStyle: style.id })}
                      >
                        <span className="text-3xl block mb-1">{style.emoji}</span>
                        <span className="text-white text-sm">{style.label}</span>
                      </OptionButton>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'clothes' && (
                <div>
                  <p className="text-slate-400 text-sm mb-2">Estilo de Roupa</p>
                  <div className="grid grid-cols-2 gap-2">
                    {CLOTHING_STYLES.map(style => (
                      <OptionButton
                        key={style.id}
                        selected={tempAppearance.clothingStyle === style.id}
                        onClick={() => setTempAppearance({ ...tempAppearance, clothingStyle: style.id })}
                      >
                        <span className="text-3xl block mb-1">{style.emoji}</span>
                        <span className="text-white text-sm">{style.label}</span>
                      </OptionButton>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'skin' && (
                <div>
                  <p className="text-slate-400 text-sm mb-2">Tom de Pele</p>
                  <div className="flex gap-3 justify-center">
                    {SKIN_TONES.map(tone => (
                      <OptionButton
                        key={tone.id}
                        selected={tempAppearance.skinTone === tone.id}
                        onClick={() => setTempAppearance({ ...tempAppearance, skinTone: tone.id })}
                      >
                        <div 
                          className="w-12 h-12 rounded-full" 
                          style={{ backgroundColor: tone.color }} 
                        />
                      </OptionButton>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="p-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl shadow-lg"
              >
                {isInitialSetup ? 'Continuar' : 'Salvar'}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
