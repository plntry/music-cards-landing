import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CardPack } from '../CardPack';
import { MusicCard, type MusicCard as MusicCardType, type CardRarity } from '../MusicCard';
import { Button } from '../ui/button';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface PackOpeningScreenProps {
  onBack: () => void;
  onGoToCollection: () => void;
}

// Mock data for demonstration
const generateRandomCard = (id: number): MusicCardType => {
  const artists = ['Taylor Swift', 'The Beatles', 'Daft Punk', 'Billie Eilish', 'Drake', 'Adele', 'Ed Sheeran', 'Kendrick Lamar'];
  const titles = ['Midnight Dreams', 'Electric Pulse', 'Golden Hour', 'Neon Nights', 'Velvet Voice', 'Crystal Clear', 'Starlight', 'Thunder Road'];
  const genres = ['Pop', 'Rock', 'Electronic', 'Hip-Hop', 'Jazz', 'Indie', 'Alternative', 'R&B'];
  const rarities: CardRarity[] = ['common', 'common', 'common', 'rare', 'rare', 'epic', 'legendary'];
  
  const rarity = rarities[Math.floor(Math.random() * rarities.length)];
  
  return {
    id: `card-${id}`,
    title: titles[Math.floor(Math.random() * titles.length)],
    artist: artists[Math.floor(Math.random() * artists.length)],
    genre: genres[Math.floor(Math.random() * genres.length)],
    rarity,
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2020 + Math.floor(Math.random() * 5),
  };
};

export function PackOpeningScreen({ onBack, onGoToCollection }: PackOpeningScreenProps) {
  const [stage, setStage] = useState<'ready' | 'opening' | 'revealing' | 'complete'>('ready');
  const [cards, setCards] = useState<MusicCardType[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const handleOpenPack = () => {
    setStage('opening');
    const newCards = Array.from({ length: 5 }, (_, i) => generateRandomCard(i));
    setCards(newCards);
    
    // Transition to revealing after pack animation
    setTimeout(() => {
      setStage('revealing');
    }, 2500);
  };

  const handleNextCard = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      setStage('complete');
    }
  };

  const handleRestart = () => {
    setStage('ready');
    setCards([]);
    setCurrentCardIndex(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary-50 to-accent-50 dark:from-background-950 dark:via-secondary-950 dark:to-accent-950 relative overflow-hidden">
      {/* Cosmic background effect */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1755456068148-afdcc11c928b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhjb3NtaWMlMjBlbmVyZ3klMjBwYXJ0aWNsZXMlMjBnbG93fGVufDF8fHx8MTc1NjE0MTIzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          animate={stage === 'opening' ? {
            scale: [1, 1.1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          } : {}}
          transition={{ duration: 2 }}
        />
      </div>

      {/* Navigation */}
      <div className="relative z-10 p-6">
        <Button
          variant="ghost"
          onClick={onBack}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </Button>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-6">
        <AnimatePresence mode="wait">
          {stage === 'ready' && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <CardPack onOpen={handleOpenPack} />
            </motion.div>
          )}

          {stage === 'opening' && (
            <motion.div
              key="opening"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <CardPack onOpen={() => {}} isOpening={true} />
              
              {/* Light rays effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
                    style={{
                      height: '200px',
                      transformOrigin: 'bottom',
                      transform: `translate(-50%, -100%) rotate(${i * 45}deg)`,
                    }}
                    animate={{
                      scaleY: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.1 + 0.5,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}

          {stage === 'revealing' && (
            <motion.div
              key="revealing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <motion.div
                className="mb-8"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  Card {currentCardIndex + 1} of {cards.length}
                </h2>
                <p className="text-muted-foreground">
                  {currentCardIndex < cards.length - 1 ? 'Click to reveal next card' : 'Last card!'}
                </p>
              </motion.div>

              <div onClick={handleNextCard} className="cursor-pointer">
                <MusicCard 
                  card={cards[currentCardIndex]} 
                  isRevealing={true}
                  className="mx-auto"
                />
              </div>

              <motion.div
                className="mt-8"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <Button
                  size="lg"
                  onClick={handleNextCard}
                  className="px-8"
                >
                  {currentCardIndex < cards.length - 1 ? 'Next Card' : 'Finish'}
                </Button>
              </motion.div>
            </motion.div>
          )}

          {stage === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <motion.div
                className="mb-8"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Pack Complete! 🎉
                </h2>
                <p className="text-lg text-muted-foreground">
                  You got {cards.length} new cards for your collection
                </p>
              </motion.div>

              {/* Card summary */}
              <div className="grid grid-cols-5 gap-4 mb-8 max-w-md mx-auto">
                {cards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <MusicCard card={card} className="scale-50 origin-center" />
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={onGoToCollection}
                  className="px-8"
                >
                  View Collection
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleRestart}
                  className="px-8"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Open Another Pack
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}