import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MusicCard, type MusicCard as MusicCardType, type CardRarity } from '../MusicCard';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Search, Filter, SortAsc, Grid3x3, List, Package } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CollectionScreenProps {
  onOpenPack: () => void;
}

// Mock collection data
const mockCollection: MusicCardType[] = [
  {
    id: '1',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    genre: 'Pop',
    rarity: 'legendary',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2022,
  },
  {
    id: '2',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    genre: 'Rock',
    rarity: 'epic',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 1975,
  },
  {
    id: '3',
    title: 'Get Lucky',
    artist: 'Daft Punk',
    genre: 'Electronic',
    rarity: 'rare',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2013,
  },
  {
    id: '4',
    title: 'bad guy',
    artist: 'Billie Eilish',
    genre: 'Alternative',
    rarity: 'rare',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2019,
  },
  {
    id: '5',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    genre: 'Pop',
    rarity: 'common',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2017,
  },
  {
    id: '6',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    genre: 'Pop',
    rarity: 'common',
    imageUrl: 'https://images.unsplash.com/photo-1616663395403-2e0052b8e595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXJzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYxNDEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    releaseYear: 2020,
  },
];

export function CollectionScreen({ onOpenPack }: CollectionScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCard, setSelectedCard] = useState<MusicCardType | null>(null);

  const filteredCards = mockCollection.filter(card => {
    const matchesSearch = card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.genre.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || 
                         activeFilter === card.rarity ||
                         activeFilter === card.genre.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const rarityStats = {
    total: mockCollection.length,
    common: mockCollection.filter(c => c.rarity === 'common').length,
    rare: mockCollection.filter(c => c.rarity === 'rare').length,
    epic: mockCollection.filter(c => c.rarity === 'epic').length,
    legendary: mockCollection.filter(c => c.rarity === 'legendary').length,
  };

  if (mockCollection.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                No Cards Yet
              </h2>
              <p className="text-muted-foreground mb-8">
                Start listening to unlock your first cards
              </p>
              <Button size="lg" onClick={onOpenPack}>
                <Package className="w-4 h-4 mr-2" />
                Open Your First Pack
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">My Collection</h1>
              <p className="text-muted-foreground">
                {rarityStats.total} cards collected
              </p>
            </div>
            
            <Button onClick={onOpenPack} className="mt-4 lg:mt-0">
              <Package className="w-4 h-4 mr-2" />
              Open Pack
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-card rounded-xl p-4 border">
              <div className="text-2xl font-bold text-foreground">{rarityStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Cards</div>
            </div>
            <div className="bg-card rounded-xl p-4 border">
              <div className="text-2xl font-bold text-gray-600">{rarityStats.common}</div>
              <div className="text-sm text-muted-foreground">Common</div>
            </div>
            <div className="bg-card rounded-xl p-4 border">
              <div className="text-2xl font-bold text-blue-600">{rarityStats.rare}</div>
              <div className="text-sm text-muted-foreground">Rare</div>
            </div>
            <div className="bg-card rounded-xl p-4 border">
              <div className="text-2xl font-bold text-purple-600">{rarityStats.epic}</div>
              <div className="text-sm text-muted-foreground">Epic</div>
            </div>
            <div className="bg-card rounded-xl p-4 border">
              <div className="text-2xl font-bold text-yellow-600">{rarityStats.legendary}</div>
              <div className="text-sm text-muted-foreground">Legendary</div>
            </div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search cards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Tabs value={activeFilter} onValueChange={setActiveFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="common">Common</TabsTrigger>
                <TabsTrigger value="rare">Rare</TabsTrigger>
                <TabsTrigger value="epic">Epic</TabsTrigger>
                <TabsTrigger value="legendary">Legendary</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3x3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredCards.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No cards match your filters</p>
            </div>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'
                : 'space-y-4'
            }>
              <AnimatePresence>
                {filteredCards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.05 }}
                    layout
                  >
                    {viewMode === 'grid' ? (
                      <MusicCard
                        card={card}
                        onClick={() => setSelectedCard(card)}
                      />
                    ) : (
                      <div className="bg-card rounded-xl p-4 border flex items-center space-x-4 hover:shadow-lg transition-shadow">
                        <ImageWithFallback
                          src={card.imageUrl}
                          alt={card.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground">{card.title}</h3>
                          <p className="text-sm text-muted-foreground">{card.artist}</p>
                          <p className="text-xs text-muted-foreground">{card.genre}</p>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                          card.rarity === 'common' ? 'bg-gray-100 text-gray-800' :
                          card.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                          card.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {card.rarity}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      {/* Card Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              className="bg-card rounded-3xl p-8 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <MusicCard card={selectedCard} className="mx-auto mb-6" />
              <div className="text-center space-y-2">
                <h2 className="text-xl font-bold text-foreground">{selectedCard.title}</h2>
                <p className="text-muted-foreground">{selectedCard.artist}</p>
                {selectedCard.album && (
                  <p className="text-sm text-muted-foreground">Album: {selectedCard.album}</p>
                )}
                <p className="text-sm text-muted-foreground">
                  {selectedCard.genre} • {selectedCard.releaseYear}
                </p>
              </div>
              <Button
                className="w-full mt-6"
                onClick={() => setSelectedCard(null)}
              >
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}