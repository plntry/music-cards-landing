import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles, Gift } from 'lucide-react';

interface CardPackProps {
  onOpen: () => void;
  isOpening?: boolean;
  className?: string;
}

export function CardPack({ onOpen, isOpening = false, className = '' }: CardPackProps) {
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpen = () => {
    if (!isOpening && !hasOpened) {
      setHasOpened(true);
      onOpen();
    }
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Background glow effect */}
      <motion.div
        className="absolute -inset-8 bg-gradient-to-r from-accent-400 via-primary-400 to-secondary-400 rounded-full blur-3xl opacity-20"
        animate={isOpening ? {
          scale: [1, 1.5, 2],
          opacity: [0.2, 0.6, 0],
        } : {
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={isOpening ? { 
          duration: 2, 
          ease: "easeOut" 
        } : { 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      {/* Pack container */}
      <motion.div
        className="relative cursor-pointer"
        onClick={handleOpen}
        whileHover={!isOpening ? { 
          scale: 1.05,
          rotateY: 5,
        } : {}}
        whileTap={!isOpening ? { scale: 0.95 } : {}}
        animate={isOpening ? {
          scale: [1, 1.2, 0.8],
          rotateY: [0, 10, -10, 0],
        } : {}}
        transition={isOpening ? { 
          duration: 1.5,
          ease: [0.175, 0.885, 0.32, 1.275]
        } : { 
          duration: 0.2 
        }}
      >
        {/* Pack image */}
        <div className="relative w-48 h-64 bg-gradient-to-br from-primary-200 via-secondary-200 to-accent-200 rounded-3xl shadow-2xl border-4 border-primary-300">
          {/* Pack design */}
          <div className="absolute inset-4 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl overflow-hidden">
            {/* Top section with logo/branding */}
            <div className="relative h-20 bg-gradient-to-r from-primary-600 to-secondary-600 flex items-center justify-center">
              <Gift className="w-8 h-8 text-white" />
              <span className="ml-2 text-lg font-bold text-white">Music Pack</span>
            </div>
            
            {/* Middle section with card silhouettes */}
            <div className="p-4 space-y-2">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="h-6 bg-gradient-to-r from-muted to-muted-foreground/20 rounded opacity-40"
                  animate={isOpening ? {
                    x: [0, Math.random() * 100 - 50],
                    y: [0, Math.random() * 100 - 50],
                    rotateZ: [0, Math.random() * 360],
                    opacity: [0.4, 0],
                  } : {}}
                  transition={{ 
                    duration: 1.5, 
                    delay: isOpening ? i * 0.1 + 0.5 : 0 
                  }}
                />
              ))}
            </div>
            
            {/* Bottom section */}
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-xs text-muted-foreground">5 CARDS INSIDE</p>
            </div>
          </div>
          
          {/* Sparkle effects */}
          <AnimatePresence>
            {(isOpening || !hasOpened) && (
              <>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    initial={{ 
                      x: 96, // center of pack
                      y: 128,
                      scale: 0,
                      opacity: 0 
                    }}
                    animate={{
                      x: 96 + Math.cos(i * 60 * Math.PI / 180) * (isOpening ? 200 : 40),
                      y: 128 + Math.sin(i * 60 * Math.PI / 180) * (isOpening ? 200 : 40),
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: isOpening ? 2 : 2,
                      delay: isOpening ? i * 0.1 : 0,
                      repeat: isOpening ? 0 : Infinity,
                      repeatDelay: 1,
                      ease: "easeOut"
                    }}
                  >
                    <Sparkles className={`w-4 h-4 ${
                      i % 3 === 0 ? 'text-accent-400' : 
                      i % 3 === 1 ? 'text-secondary-400' : 'text-primary-400'
                    }`} />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Action text */}
      {!isOpening && !hasOpened && (
        <motion.div 
          className="mt-6 text-center"
          animate={{ 
            y: [0, -5, 0],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <p className="text-lg font-medium text-foreground mb-2">Open Your Pack</p>
          <p className="text-sm text-muted-foreground">Click to reveal 5 music cards</p>
        </motion.div>
      )}
      
      {isOpening && (
        <motion.div 
          className="mt-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-lg font-medium text-foreground">Opening...</p>
          <p className="text-sm text-muted-foreground">Revealing your cards</p>
        </motion.div>
      )}
    </div>
  );
}