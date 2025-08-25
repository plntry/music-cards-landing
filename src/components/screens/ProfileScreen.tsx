import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  User, 
  Calendar, 
  Trophy, 
  Star, 
  Flame, 
  Gift, 
  Music, 
  Clock,
  Target,
  Zap
} from 'lucide-react';

interface ProfileScreenProps {
  onOpenDailyPack: () => void;
}

// Mock user data
const userData = {
  username: "MusicLover2024",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
  level: 15,
  xp: 2840,
  xpToNext: 3200,
  coins: 1250,
  totalCards: 47,
  setsCompleted: 3,
  listeningStreak: 12,
  joinDate: "January 2024",
  favoriteGenre: "Indie Rock",
  dailyPackAvailable: true,
  lastPackOpened: "2 hours ago",
};

const achievements = [
  { name: "First Pack", description: "Opened your first card pack", icon: Gift, earned: true },
  { name: "Rare Collector", description: "Collected 10 rare cards", icon: Star, earned: true },
  { name: "Week Streak", description: "7 day listening streak", icon: Flame, earned: true },
  { name: "Genre Master", description: "Collect cards from 5 different genres", icon: Music, earned: false },
  { name: "Legendary Hunter", description: "Find your first legendary card", icon: Trophy, earned: false },
  { name: "Trade Master", description: "Complete 10 trades", icon: Target, earned: false },
];

const recentActivity = [
  { action: "Opened Premium Pack", result: "Got Epic 'Bohemian Rhapsody'", time: "2 hours ago" },
  { action: "Completed Trade", result: "Traded 3 Commons for 1 Rare", time: "1 day ago" },
  { action: "Listening Milestone", result: "50 hours of listening this month", time: "2 days ago" },
  { action: "New Achievement", result: "Earned 'Rare Collector'", time: "3 days ago" },
];

export function ProfileScreen({ onOpenDailyPack }: ProfileScreenProps) {
  const progressPercent = (userData.xp / userData.xpToNext) * 100;

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center space-x-6 mb-6 lg:mb-0">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={userData.avatar} alt={userData.username} />
                    <AvatarFallback>
                      <User className="w-12 h-12" />
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">{userData.username}</h1>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Joined {userData.joinDate}
                      </span>
                      <span className="flex items-center">
                        <Music className="w-4 h-4 mr-1" />
                        Loves {userData.favoriteGenre}
                      </span>
                    </div>
                    
                    {/* Level Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Level {userData.level}</span>
                        <span className="text-sm text-muted-foreground">
                          {userData.xp} / {userData.xpToNext} XP
                        </span>
                      </div>
                      <Progress value={progressPercent} className="w-64" />
                    </div>
                  </div>
                </div>
                
                {/* Daily Pack */}
                <div className="text-center lg:text-right">
                  <div className="bg-gradient-to-r from-accent-400 to-primary-400 rounded-2xl p-6 mb-4">
                    <Gift className="w-8 h-8 text-white mx-auto lg:mx-0 mb-2" />
                    <h3 className="text-lg font-bold text-white mb-1">Daily Pack</h3>
                    <p className="text-white/80 text-sm mb-4">
                      {userData.dailyPackAvailable ? 'Ready to claim!' : 'Come back tomorrow'}
                    </p>
                    <Button
                      size="lg"
                      onClick={onOpenDailyPack}
                      disabled={!userData.dailyPackAvailable}
                      className="bg-white text-primary-600 hover:bg-gray-100"
                    >
                      {userData.dailyPackAvailable ? 'Claim Pack' : 'Claimed'}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Last pack: {userData.lastPackOpened}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Stats */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Gift className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{userData.totalCards}</div>
                    <div className="text-sm text-muted-foreground">Total Cards</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Zap className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{userData.coins}</div>
                    <div className="text-sm text-muted-foreground">Coins</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Trophy className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{userData.setsCompleted}</div>
                    <div className="text-sm text-muted-foreground">Sets Complete</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Flame className="w-6 h-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{userData.listeningStreak}</div>
                    <div className="text-sm text-muted-foreground">Day Streak</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.result}</p>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {activity.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <motion.div
                        key={index}
                        className={`flex items-center space-x-3 p-3 rounded-lg border ${
                          achievement.earned 
                            ? 'bg-primary-50 dark:bg-primary-950 border-primary-200 dark:border-primary-800' 
                            : 'bg-muted/50 border-muted'
                        }`}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          achievement.earned 
                            ? 'bg-primary-500 text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <p className={`font-medium ${
                              achievement.earned ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {achievement.name}
                            </p>
                            {achievement.earned && (
                              <Badge variant="default" className="text-xs">Earned</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}