import { UserProfile, Mission, PlantedTree, LeaderboardEntry, CommunityPost, Challenge, Achievement, NotificationItem } from './types';

export const currentUserMock: UserProfile = {
  id: 'user-01',
  name: 'Shubham Bhamare',
  username: '@shubham_beej',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  college: 'COEP Technological University',
  city: 'Pune, India',
  level: 2,
  xp: 2340,
  greenScore: 890,
  carbonSaved: 12.4,
  currentStreak: 18,
  longestStreak: 24,
  treesPlanted: 14,
  seedsPlanted: 32,
  bio: 'Building green habits daily 🌱 CodeBros @ PIXXELHACK 2.0',
  joinedDate: 'August 2026'
};

export const initialMissions: Mission[] = [
  {
    id: 'm-1',
    title: 'Plant 3 Trees',
    shortDescription: 'Let\'s add more green to our beautiful planet.',
    description: 'Help restore our planet by planting native tree saplings in your local community or college campus. Every tree absorbs approximately 22kg of CO2 per year.',
    category: 'Tree Plantation',
    difficulty: 'Medium',
    estimatedMinutes: 20,
    xpReward: 350,
    greenScoreReward: 120,
    carbonImpact: 12.4,
    seedReward: 3,
    verificationType: 'AI Image',
    impactExplanation: 'Trees act as natural carbon sinks, cool local ambient temperatures, prevent soil erosion, and create vital micro-habitats for birds and urban wildlife.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    popularCount: 1240
  },
  {
    id: 'm-2',
    title: 'Segregate E-Waste',
    shortDescription: 'Drop off old electronics at a certified recycling hub.',
    description: 'Collect unused cables, old batteries, or broken gadgets and deposit them at an authorized electronic waste recycling center in your city.',
    category: 'Waste Management',
    difficulty: 'Easy',
    estimatedMinutes: 15,
    xpReward: 200,
    greenScoreReward: 80,
    carbonImpact: 4.5,
    seedReward: 1,
    verificationType: 'Photo',
    impactExplanation: 'Prevents toxic heavy metals like lead, mercury, and cadmium from leaching into groundwater and landfill ecosystems.',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=800',
    popularCount: 890
  },
  {
    id: 'm-3',
    title: 'Zero Plastic Campus Walk',
    shortDescription: 'Carry your own reusable bottle and canvas tote today.',
    description: 'Avoid all single-use plastics for 24 hours. Use stainless steel bottles, cotton tote bags, and refuse plastic straws or cutlery.',
    category: 'Sustainable Transport',
    difficulty: 'Easy',
    estimatedMinutes: 10,
    xpReward: 150,
    greenScoreReward: 60,
    carbonImpact: 2.1,
    seedReward: 1,
    verificationType: 'AI Image',
    impactExplanation: 'Reduces demand for petroleum-based single-use polymers and prevents plastic pollution from washing into oceans.',
    image: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=800',
    popularCount: 2150
  },
  {
    id: 'm-4',
    title: 'Solar Energy Audit',
    shortDescription: 'Switch off unnecessary lights & monitor solar power usage.',
    description: 'Conduct a personal energy audit in your room or office. Ensure all non-essential electronics are unplugged during peak grid load hours.',
    category: 'Energy Saving',
    difficulty: 'Medium',
    estimatedMinutes: 30,
    xpReward: 280,
    greenScoreReward: 95,
    carbonImpact: 6.8,
    seedReward: 2,
    verificationType: 'Photo',
    impactExplanation: 'Decreases peak power consumption demand on fossil-fuel power grids, directly cutting coal-fired greenhouse gas emissions.',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    popularCount: 670
  }
];

export const userTreesMock: PlantedTree[] = [
  {
    id: 'tree-1',
    missionTitle: 'Plant 3 Trees',
    datePlanted: 'August 06, 2026',
    carbonSaved: 12.4,
    memoryImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400',
    growthStage: 'Mature Tree',
    position: [-2, 0, -1],
    species: 'Neem Tree (Azadirachta indica)'
  },
  {
    id: 'tree-2',
    missionTitle: 'Community Garden Volunteering',
    datePlanted: 'August 04, 2026',
    carbonSaved: 8.5,
    memoryImage: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=400',
    growthStage: 'Sapling',
    position: [1.5, 0, -2],
    species: 'Banyan Tree (Ficus benghalensis)'
  },
  {
    id: 'tree-3',
    missionTitle: 'Campus Reforestation Drive',
    datePlanted: 'August 01, 2026',
    carbonSaved: 15.0,
    memoryImage: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=400',
    growthStage: 'Mature Tree',
    position: [0, 0, 1.8],
    species: 'Gulmohar (Delonix regia)'
  },
  {
    id: 'tree-4',
    missionTitle: 'Zero Waste Week Challenge',
    datePlanted: 'July 28, 2026',
    carbonSaved: 6.2,
    memoryImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400',
    growthStage: 'Sprout',
    position: [-1.2, 0, 1.2],
    species: 'Mango Sapling'
  }
];

export const globalLeaderboardMock: LeaderboardEntry[] = [
  { rank: 1, previousRank: 1, name: 'Prathamesh Raul', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', college: 'IIT Bombay', city: 'Mumbai', greenScore: 1450, treesPlanted: 28, carbonSaved: 48.2, xp: 4890 },
  { rank: 2, previousRank: 3, name: 'Shubham Bhamare', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', college: 'COEP Tech', city: 'Pune', greenScore: 1290, treesPlanted: 24, carbonSaved: 38.6, xp: 4120, isCurrentUser: true },
  { rank: 3, previousRank: 2, name: 'Aarav Sharma', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', college: 'BITS Pilani', city: 'Goa', greenScore: 1180, treesPlanted: 21, carbonSaved: 32.1, xp: 3750 },
  { rank: 4, previousRank: 6, name: 'Ananya Deshmukh', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', college: 'VJTI Mumbai', city: 'Mumbai', greenScore: 1050, treesPlanted: 18, carbonSaved: 29.4, xp: 3340 },
  { rank: 5, previousRank: 4, name: 'Rohan Mehta', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200', college: 'NIT Trichy', city: 'Trichy', greenScore: 980, treesPlanted: 15, carbonSaved: 25.0, xp: 2980 }
];

export const communityPostsMock: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Prathamesh Raul',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    authorCollege: 'CodeBros @ PIXXELHACK 2.0',
    missionTitle: 'Planted 5 Neem Saplings on Campus',
    caption: 'Great weekend drive with the CodeBros team! Every action plants tomorrow. 🌿🌱 #Beej #PIXXELHACK',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    timestamp: '2 hours ago',
    likesCount: 142,
    celebrateCount: 89,
    commentsCount: 18,
    isLiked: true,
    carbonSaved: 22.0
  },
  {
    id: 'post-2',
    authorName: 'Ananya Deshmukh',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    authorCollege: 'VJTI Green Club',
    missionTitle: 'Campus E-Waste Collection Drive',
    caption: 'Collected over 45kg of obsolete electronics today! Certified recycling centers will handle the rest. 🔋💻',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=800',
    timestamp: '5 hours ago',
    likesCount: 98,
    celebrateCount: 45,
    commentsCount: 9,
    carbonSaved: 14.5
  }
];

export const challengesMock: Challenge[] = [
  {
    id: 'c-1',
    title: 'PIXXELHACK 1,000 Trees Sprint',
    description: 'Collective goal for all PIXXELHACK 2.0 participating colleges to plant 1,000 real & digital trees.',
    type: 'Campus',
    participantsCount: 1420,
    targetGoal: 1000,
    currentProgress: 760,
    rewardXP: 1000,
    rewardBadge: 'Golden Oak Badge',
    endsInHours: 48,
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'c-2',
    title: 'National Carbon Cut Month',
    description: 'Reduce cumulative carbon footprints across 50 Indian cities through daily sustainable transit and energy audits.',
    type: 'National',
    participantsCount: 8900,
    targetGoal: 50000,
    currentProgress: 34200,
    rewardXP: 2500,
    rewardBadge: 'Earth Guardian Titan',
    endsInHours: 360,
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=600'
  }
];

export const achievementsMock: Achievement[] = [
  { id: 'ach-1', title: 'First Seed Planted', description: 'Complete your first real-world sustainability mission.', icon: '🌱', category: 'Seeds', rarity: 'Common', unlockedAt: 'Aug 01, 2026', progress: 100, isUnlocked: true },
  { id: 'ach-2', title: 'Forest Pioneer', description: 'Grow 10 mature trees in your digital ecosystem.', icon: '🌳', category: 'Trees', rarity: 'Rare', unlockedAt: 'Aug 05, 2026', progress: 100, isUnlocked: true },
  { id: 'ach-3', title: 'Wildlife Haven', description: 'Attract birds and butterflies to your Living Earth by achieving a 15-day streak.', icon: '🕊️', category: 'Wildlife', rarity: 'Epic', unlockedAt: 'Aug 07, 2026', progress: 100, isUnlocked: true },
  { id: 'ach-4', title: 'PIXXELHACK Champion', description: 'Top 3 ranking in the college sustainability leaderboard.', icon: '🏆', category: 'Community', rarity: 'Legendary', progress: 85, isUnlocked: false },
];

export const notificationsMock: NotificationItem[] = [
  { id: 'n-1', title: 'AI Verification Approved! 🎉', message: 'Your proof for "Plant 3 Trees" was verified. +350 XP & +3 Seeds added.', timestamp: '10 min ago', type: 'mission', isRead: false },
  { id: 'n-2', title: 'Streak Milestone! 🔥', message: 'You reached an 18-day eco streak! Your Living Earth spawned morning birds.', timestamp: '2 hours ago', type: 'forest', isRead: false },
  { id: 'n-3', title: 'Leaderboard Rank Up! ⬆️', message: 'You moved up to #2 on the COEP Tech Sustainability Leaderboard.', timestamp: '1 day ago', type: 'leaderboard', isRead: true }
];
