import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { LandingScreen } from './components/screens/LandingScreen';
import { PackOpeningScreen } from './components/screens/PackOpeningScreen';
import { CollectionScreen } from './components/screens/CollectionScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

type Screen = 'landing' | 'packs' | 'collection' | 'profile' | 'trade';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize dark mode from system preference
  useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(isDark);
    
    // Apply dark class to html element
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleConnectSpotify = () => {
    toast.success('Spotify connection coming soon!', {
      description: 'This feature will connect to your Spotify account to generate personalized cards.',
    });
  };

  const handleOpenFreePack = () => {
    setCurrentScreen('packs');
  };

  const handleOpenDailyPack = () => {
    setCurrentScreen('packs');
    toast.success('Opening your daily pack!');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return (
          <LandingScreen
            onConnectSpotify={handleConnectSpotify}
            onOpenFreePack={handleOpenFreePack}
          />
        );
      case 'packs':
        return (
          <PackOpeningScreen
            onBack={() => setCurrentScreen('landing')}
            onGoToCollection={() => setCurrentScreen('collection')}
          />
        );
      case 'collection':
        return (
          <CollectionScreen
            onOpenPack={() => setCurrentScreen('packs')}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            onOpenDailyPack={handleOpenDailyPack}
          />
        );
      case 'trade':
        return (
          <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-4">Trade with Friends</h2>
              <p className="text-muted-foreground mb-6">Trading functionality coming soon!</p>
              <p className="text-sm text-muted-foreground">
                Connect with friends, negotiate trades, and expand your collection.
              </p>
            </motion.div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        currentScreen={currentScreen}
        onScreenChange={setCurrentScreen}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderCurrentScreen()}
        </motion.div>
      </AnimatePresence>
      
      <Toaster />
    </div>
  );
}