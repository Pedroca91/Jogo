'use client';

import { motion } from 'framer-motion';
import { CharacterAppearance } from '@/lib/game-types';

interface CharacterAvatarProps {
  appearance: CharacterAppearance;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
  className?: string;
}

const SKIN_COLORS: Record<number, { skin: string; shadow: string }> = {
  1: { skin: '#f8d5c2', shadow: '#e8c5b2' },
  2: { skin: '#e8beac', shadow: '#d8ae9c' },
  3: { skin: '#c9a687', shadow: '#b99677' },
  4: { skin: '#8d5524', shadow: '#7d4514' },
  5: { skin: '#5c3d2e', shadow: '#4c2d1e' },
};

const HAIR_COLORS = {
  preto: { main: '#1a1a1a', highlight: '#333333' },
  castanho: { main: '#5c4033', highlight: '#7c5043' },
  loiro: { main: '#d4a017', highlight: '#e4b027' },
  ruivo: { main: '#b7410e', highlight: '#d7611e' },
  grisalho: { main: '#808080', highlight: '#a0a0a0' },
};

const CLOTHING_COLORS = {
  casual: { main: '#f4a460', secondary: '#e8965a', accent: '#fff5ee' },
  formal: { main: '#2c3e50', secondary: '#1a252f', accent: '#ffffff' },
  esportivo: { main: '#e74c3c', secondary: '#c0392b', accent: '#ffffff' },
  social: { main: '#3498db', secondary: '#2980b9', accent: '#ffffff' },
};

const sizeMap = {
  small: { width: 120, height: 180 },
  medium: { width: 200, height: 300 },
  large: { width: 280, height: 420 },
};

export function CharacterAvatar({ 
  appearance, 
  size = 'medium', 
  animated = true,
  className = '' 
}: CharacterAvatarProps) {
  const { width, height } = sizeMap[size];
  const skin = SKIN_COLORS[appearance.skinTone] || SKIN_COLORS[3];
  const hair = HAIR_COLORS[appearance.hairColor] || HAIR_COLORS.castanho;
  const clothes = CLOTHING_COLORS[appearance.clothingStyle] || CLOTHING_COLORS.casual;

  const Wrapper = animated ? motion.div : 'div';
  const wrapperProps = animated ? {
    initial: { y: 10, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.5 }
  } : {};

  return (
    <Wrapper {...wrapperProps} className={`relative ${className}`} style={{ width, height }}>
      <svg
        viewBox="0 0 200 300"
        width={width}
        height={height}
        className="drop-shadow-xl"
      >
        {/* Definitions */}
        <defs>
          <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={skin.skin} />
            <stop offset="100%" stopColor={skin.shadow} />
          </linearGradient>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={hair.highlight} />
            <stop offset="100%" stopColor={hair.main} />
          </linearGradient>
          <linearGradient id="clothesGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={clothes.main} />
            <stop offset="100%" stopColor={clothes.secondary} />
          </linearGradient>
        </defs>

        {/* Body / Clothes */}
        <g>
          {/* Main Body */}
          <path
            d="M70 155 Q100 140 130 155 L145 250 Q100 260 55 250 Z"
            fill="url(#clothesGradient)"
            stroke={clothes.secondary}
            strokeWidth="2"
          />
          
          {/* Collar/Details based on style */}
          {appearance.clothingStyle === 'formal' && (
            <>
              <path d="M85 155 L100 180 L115 155" fill="none" stroke="#ffffff" strokeWidth="2" />
              <circle cx="100" cy="175" r="3" fill="#ffffff" />
            </>
          )}
          {appearance.clothingStyle === 'casual' && (
            <path d="M80 155 Q100 165 120 155" fill="none" stroke={clothes.accent} strokeWidth="3" />
          )}
          {appearance.clothingStyle === 'esportivo' && (
            <>
              <path d="M70 180 L130 180" stroke="#ffffff" strokeWidth="3" />
              <path d="M70 190 L130 190" stroke="#ffffff" strokeWidth="3" />
            </>
          )}
          {appearance.clothingStyle === 'social' && (
            <>
              <rect x="95" y="155" width="10" height="20" fill="#2c3e50" />
              <circle cx="100" cy="160" r="2" fill="#ffffff" />
              <circle cx="100" cy="168" r="2" fill="#ffffff" />
            </>
          )}
        </g>

        {/* Neck */}
        <ellipse cx="100" cy="145" rx="15" ry="12" fill="url(#skinGradient)" />

        {/* Arms */}
        <g>
          {/* Left Arm */}
          <path
            d="M70 160 Q45 200 50 250"
            fill="none"
            stroke="url(#clothesGradient)"
            strokeWidth="25"
            strokeLinecap="round"
          />
          {/* Left Hand */}
          <ellipse cx="50" cy="252" rx="12" ry="14" fill="url(#skinGradient)" />
          
          {/* Right Arm */}
          <path
            d="M130 160 Q155 200 150 250"
            fill="none"
            stroke="url(#clothesGradient)"
            strokeWidth="25"
            strokeLinecap="round"
          />
          {/* Right Hand */}
          <ellipse cx="150" cy="252" rx="12" ry="14" fill="url(#skinGradient)" />
        </g>

        {/* Legs / Pants */}
        <g>
          {/* Left Leg */}
          <path
            d="M75 245 L70 295"
            stroke="#6b8ba4"
            strokeWidth="28"
            strokeLinecap="round"
          />
          {/* Right Leg */}
          <path
            d="M125 245 L130 295"
            stroke="#6b8ba4"
            strokeWidth="28"
            strokeLinecap="round"
          />
          {/* Shoes */}
          <ellipse cx="70" cy="296" rx="16" ry="8" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="1" />
          <ellipse cx="130" cy="296" rx="16" ry="8" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="1" />
        </g>

        {/* Head */}
        <g>
          {/* Face Shape */}
          <ellipse cx="100" cy="85" rx="45" ry="55" fill="url(#skinGradient)" />
          
          {/* Ears */}
          <ellipse cx="55" cy="85" rx="8" ry="12" fill="url(#skinGradient)" />
          <ellipse cx="145" cy="85" rx="8" ry="12" fill="url(#skinGradient)" />

          {/* Hair - Back layer (for longer hair) */}
          {(appearance.hairStyle === 'medio' || appearance.hairStyle === 'longo') && (
            <path
              d={appearance.hairStyle === 'longo' 
                ? "M50 75 Q45 130 55 150 L55 85 Q55 30 100 25 Q145 30 145 85 L145 150 Q155 130 150 75"
                : "M55 75 Q50 100 55 115 L55 85 Q55 30 100 25 Q145 30 145 85 L145 115 Q150 100 145 75"
              }
              fill="url(#hairGradient)"
            />
          )}
          
          {/* Hair - Main */}
          {appearance.hairStyle !== 'careca' && (
            <path
              d={appearance.hairStyle === 'curto'
                ? "M55 75 Q55 30 100 25 Q145 30 145 75 Q145 50 100 45 Q55 50 55 75"
                : appearance.hairStyle === 'medio'
                ? "M55 85 Q55 25 100 20 Q145 25 145 85 Q140 55 100 50 Q60 55 55 85"
                : "M55 85 Q55 20 100 15 Q145 20 145 85 Q140 50 100 45 Q60 50 55 85"
              }
              fill="url(#hairGradient)"
            />
          )}
          
          {/* Hair - Messy top spikes */}
          {(appearance.hairStyle === 'curto' || appearance.hairStyle === 'medio') && (
            <g fill={hair.main}>
              <path d="M65 45 Q70 25 80 40 Q75 35 65 45" />
              <path d="M90 35 Q95 15 105 32 Q100 25 90 35" />
              <path d="M115 38 Q125 20 130 42 Q125 32 115 38" />
              {appearance.hairStyle === 'medio' && (
                <>
                  <path d="M55 60 Q50 45 60 55" />
                  <path d="M140 55 Q150 45 145 60" />
                </>
              )}
            </g>
          )}

          {/* Eyes */}
          <g>
            {/* Eye whites */}
            <ellipse cx="78" cy="85" rx="12" ry="10" fill="#ffffff" />
            <ellipse cx="122" cy="85" rx="12" ry="10" fill="#ffffff" />
            {/* Pupils */}
            <circle cx="80" cy="86" r="6" fill="#2c2c2c" />
            <circle cx="124" cy="86" r="6" fill="#2c2c2c" />
            {/* Eye shine */}
            <circle cx="82" cy="84" r="2" fill="#ffffff" />
            <circle cx="126" cy="84" r="2" fill="#ffffff" />
            {/* Eyebrows */}
            <path d="M65 72 Q78 68 90 72" fill="none" stroke={hair.main} strokeWidth="3" strokeLinecap="round" />
            <path d="M110 72 Q122 68 135 72" fill="none" stroke={hair.main} strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Nose */}
          <path d="M100 90 Q105 100 100 105" fill="none" stroke={skin.shadow} strokeWidth="2" strokeLinecap="round" />

          {/* Mouth - Happy smile */}
          <path d="M85 115 Q100 130 115 115" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          {/* Teeth hint */}
          <path d="M90 118 Q100 125 110 118" fill="#ffffff" />

          {/* Beard */}
          {appearance.beardStyle !== 'sem' && (
            <g fill={hair.main} opacity="0.9">
              {appearance.beardStyle === 'cavanhaque' && (
                <path d="M90 120 Q100 145 110 120 Q105 135 100 140 Q95 135 90 120" />
              )}
              {appearance.beardStyle === 'barba_curta' && (
                <>
                  <path d="M65 105 Q65 125 80 130 Q100 135 120 130 Q135 125 135 105 Q135 115 120 120 Q100 123 80 120 Q65 115 65 105" />
                  <ellipse cx="55" cy="95" rx="5" ry="10" />
                  <ellipse cx="145" cy="95" rx="5" ry="10" />
                </>
              )}
              {appearance.beardStyle === 'barba_longa' && (
                <>
                  <path d="M60 100 Q55 130 70 155 Q100 170 130 155 Q145 130 140 100 Q140 125 120 140 Q100 150 80 140 Q60 125 60 100" />
                  <ellipse cx="55" cy="95" rx="6" ry="12" />
                  <ellipse cx="145" cy="95" rx="6" ry="12" />
                </>
              )}
            </g>
          )}

          {/* Blush */}
          <ellipse cx="68" cy="100" rx="8" ry="5" fill="#ffb6c1" opacity="0.4" />
          <ellipse cx="132" cy="100" rx="8" ry="5" fill="#ffb6c1" opacity="0.4" />
        </g>
      </svg>
    </Wrapper>
  );
}
