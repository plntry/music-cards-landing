import React from 'react';
import { motion } from 'motion/react';
import { Home, Package, Grid3x3, User, Users, Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const navItems = [
  { id: 'landing', label: 'Home', icon: Home },
  { id: 'packs', label: 'Packs', icon: Package },
  { id: 'collection', label: 'Collection', icon: Grid3x3 },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'trade', label: 'Trade', icon: Users },
];

export function Navigation({ currentScreen, onScreenChange, isDarkMode, onToggleDarkMode }: NavigationProps) {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">MusicCards</span>
          </motion.div>
          
          {/* Navigation items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onScreenChange(item.id)}
                  className="relative"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-primary rounded-md -z-10"
                      layoutId="activeTab"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Button>
              );
            })}
          </div>
          
          {/* Dark mode toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleDarkMode}
            className="p-2"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        </div>
        
        {/* Mobile navigation */}
        <div className="md:hidden pb-4">
          <div className="flex justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => onScreenChange(item.id)}
                  className={`flex flex-col items-center p-2 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}