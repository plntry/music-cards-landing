import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, Heart, Zap, Crown } from 'lucide-react';

export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface MusicCard {
  id: string;
  title: string;
  artist: string;
  album?: string;
  genre: string;
  rarity: CardRarity;
  imageUrl: string;
  releaseYear?: number;
}

interface MusicCardProps {
  card: MusicCard;
  isRevealing?: boolean;
  onClick?: () => void;
  className?: string;
}

const rarityConfig = {
  common: {
    gradient: 'from-gray-400 to-gray-600',
    glow: 'shadow-gray-400/20',
    icon: Star,
    borderColor: 'border-gray-400',
  },
  rare: {
    gradient: 'from-blue-400 to-blue-600',
    glow: 'shadow-blue-400/40',
    icon: Heart,
    borderColor: 'border-blue-400',
  },
  epic: {
    gradient: 'from-purple-400 to-purple-600',
    glow: 'shadow-purple-400/60',
    icon: Zap,
    borderColor: 'border-purple-400',
  },
  legendary: {
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    glow: 'shadow-yellow-400/80',
    icon: Crown,
    borderColor: 'border-yellow-400',
  },
};

export function MusicCard({ card, isRevealing = false, onClick, className = '' }: MusicCardProps) {
  const config = rarityConfig[card.rarity];
  const Icon = config.icon;

  return (
    <motion.div
      className={`group relative cursor-pointer ${className}`}
      onClick={onClick}
      initial={isRevealing ? { scale: 0, rotateY: 180 } : false}
      animate={isRevealing ? { scale: 1, rotateY: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        ease: [0.175, 0.885, 0.32, 1.275],
        delay: isRevealing ? 0.3 : 0
      }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glow effect for rare cards */}
      {card.rarity !== 'common' && (
        <motion.div
          className={`absolute -inset-1 bg-gradient-to-r ${config.gradient} rounded-3xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300 ${config.glow}`}
          animate={isRevealing ? {
            opacity: [0, 1, 0.75],
            scale: [0.8, 1.2, 1],
          } : {}}
          transition={{ duration: 1.5, delay: isRevealing ? 0.5 : 0 }}
        />
      )}
      
      {/* Card container */}
      <div className={`relative bg-card rounded-3xl overflow-hidden border-2 ${config.borderColor} h-80 w-56`}>
        {/* Rarity gradient border */}
        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-10`} />
        
        {/* Card image */}
        <div className="relative h-48 overflow-hidden">
          <ImageWithFallback
            src={card.imageUrl}
            alt={`${card.title} by ${card.artist}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Rarity icon */}
          <div className={`absolute top-3 right-3 p-2 rounded-full bg-gradient-to-br ${config.gradient} text-white shadow-lg`}>
            <Icon className="w-4 h-4" />
          </div>
          
          {/* Shine effect for legendary cards */}
          {card.rarity === 'legendary' && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={isRevealing ? {
                x: [-300, 300],
                opacity: [0, 1, 0],
              } : {}}
              transition={{ 
                duration: 1, 
                delay: isRevealing ? 1 : 0,
                ease: "easeInOut"
              }}
              style={{ transform: 'skewX(-20deg)' }}
            />
          )}
        </div>
        
        {/* Card content */}
        <div className="p-4 space-y-2">
          <h3 className="text-base font-medium text-foreground line-clamp-1">{card.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{card.artist}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{card.genre}</span>
            <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${config.gradient} text-white font-medium capitalize`}>
              {card.rarity}
            </span>
          </div>
          
          {card.releaseYear && (
            <p className="text-xs text-muted-foreground">{card.releaseYear}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}