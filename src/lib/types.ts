export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  college: string;
  city: string;
  level: number;
  xp: number;
  greenScore: number;
  carbonSaved: number; // in kg
  currentStreak: number;
  longestStreak: number;
  treesPlanted: number;
  seedsPlanted: number;
  bio: string;
  joinedDate: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: 'Tree Plantation' | 'Waste Management' | 'Energy Saving' | 'Sustainable Transport' | 'Community Action';
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  estimatedMinutes: number;
  xpReward: number;
  greenScoreReward: number;
  carbonImpact: number; // in kg
  seedReward: number;
  verificationType: 'Photo' | 'GPS' | 'QR Code' | 'AI Image';
  impactExplanation: string;
  image: string;
  popularCount: number;
}

export interface PlantedTree {
  id: string;
  missionTitle: string;
  datePlanted: string;
  carbonSaved: number;
  memoryImage: string;
  growthStage: 'Seed' | 'Sprout' | 'Sapling' | 'Mature Tree';
  position: [number, number, number]; // 3D coordinates in forest
  species: string;
}

export interface LeaderboardEntry {
  rank: number;
  previousRank: number;
  name: string;
  avatar: string;
  college: string;
  city: string;
  greenScore: number;
  treesPlanted: number;
  carbonSaved: number;
  xp: number;
  isCurrentUser?: boolean;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorCollege: string;
  missionTitle: string;
  caption: string;
  image: string;
  timestamp: string;
  likesCount: number;
  celebrateCount: number;
  commentsCount: number;
  isLiked?: boolean;
  isCelebrated?: boolean;
  carbonSaved: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'Weekly' | 'Monthly' | 'Campus' | 'National';
  participantsCount: number;
  targetGoal: number; // e.g. 10,000 trees
  currentProgress: number;
  rewardXP: number;
  rewardBadge: string;
  endsInHours: number;
  image: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Seeds' | 'Trees' | 'Wildlife' | 'Community';
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlockedAt?: string;
  progress: number; // 0 to 100
  isUnlocked: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'mission' | 'reward' | 'leaderboard' | 'community' | 'forest';
  isRead: boolean;
}
