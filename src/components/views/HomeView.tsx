'use client';

import React from 'react';
import { UserProfile, Mission } from '@/lib/types';
import { LivingEarth } from '../3d/LivingEarth';
import {
  Trees, Wind, Flame, Zap, ArrowRight, ShieldCheck, Share2, Award, Users, Trophy, Sparkles,
  ArrowUp, Award as BadgeIcon, ExternalLink, Globe
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeViewProps {
  user: UserProfile;
  todaysMission: Mission;
  onOpenMission: (mission: Mission) => void;
  onNavigate: (tab: any) => void;
  onOpenShareCard: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  todaysMission,
  onOpenMission,
  onNavigate,
  onOpenShareCard
}) => {
  const handleOpenGoogleEarth = () => {
    window.open('https://earth.google.com/web/', '_blank');
  };

  return (
    <div className="pb-32 pt-4 px-4 max-w-md mx-auto space-y-6 text-[#1B1C19]">
      {/* 1. TOP HEADER SECTION */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-editorial text-3xl font-extrabold tracking-tight text-[#01261F]">
            Good Morning, {user.name.split(' ')[0]}
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-0.5">Let&apos;s make today count.</p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#C1FF72] px-3.5 py-1.5 rounded-full border border-[#01261F]/10 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#01261F]" />
          <span className="text-xs font-black text-[#01261F]">Level 12</span>
        </div>
      </div>

      {/* 2. CENTERPIECE: LIVING EARTH SHADER WITH GOOGLE EARTH REDIRECT */}
      <div className="stitch-card p-5 relative overflow-hidden text-center bg-gradient-to-b from-white via-[#FBF9F4] to-[#F0EEE9] border border-[#01261F]/10 shadow-xl group">
        {/* Falling Leaves Particle Glow Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute top-2 left-6 text-[#01261F]/20 text-xs animate-bounce">🌱</div>
          <div className="absolute top-8 right-10 text-[#01261F]/30 text-sm animate-pulse">🍃</div>
          <div className="absolute bottom-6 left-12 text-[#01261F]/20 text-xs">🌿</div>
        </div>

        <div className="flex items-center justify-between text-xs font-bold text-gray-500 mb-1 px-1 z-20 relative">
          <span className="font-editorial text-sm font-bold text-[#01261F] tracking-wide flex items-center gap-1">
            Living Earth Shader <Globe className="w-4 h-4 text-[#0288D1]" />
          </span>

          <button
            onClick={handleOpenGoogleEarth}
            className="text-[#01261F] bg-[#C1FF72] hover:bg-[#a8f04f] px-3 py-1 rounded-full text-[10px] font-black flex items-center gap-1 shadow-xs transition-all border border-[#01261F]/10"
          >
            <span>Google Earth</span>
            <ExternalLink className="w-3 h-3 text-[#01261F]" />
          </button>
        </div>

        {/* Clickable Globe Canvas Container */}
        <div
          onClick={handleOpenGoogleEarth}
          className="w-full h-64 relative flex items-center justify-center my-2 z-20 cursor-pointer group hover:scale-[1.02] transition-transform"
          title="Click to launch Google Earth 3D satellite view"
        >
          <LivingEarth interactive={true} greenLevel={user.greenScore / 10} className="w-full h-full" />

          {/* Floating Hover Badge */}
          <div className="absolute bottom-2 bg-[#01261F]/90 backdrop-blur-md text-[#C1FF72] text-[10px] font-black px-3 py-1 rounded-full opacity-90 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-lg border border-[#C1FF72]/30">
            <Globe className="w-3.5 h-3.5" />
            <span>Click to Open in Google Earth 🚀</span>
          </div>
        </div>

        <p className="text-[11px] text-gray-500 font-medium italic z-20 relative">
          Rotate 360° • Click globe to launch Google Earth 3D view
        </p>
      </div>

      {/* 3. STATS GRID SECTION (Green Score, Today's Impact, Current Streak, Total XP) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Green Score */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('forest')}
          className="stitch-card p-4 cursor-pointer hover:border-[#C1FF72]"
        >
          <div className="flex items-center gap-1.5 mb-2">
            <BadgeIcon className="w-4 h-4 text-[#01261F]" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Green Score</span>
          </div>
          <div className="text-2xl font-black tabular-nums text-[#01261F]">4,560</div>
          <div className="text-[11px] font-bold text-[#01261F] flex items-center gap-0.5 mt-1">
            <ArrowUp className="w-3 h-3 text-[#01261F]" />
            <span>120 today</span>
          </div>
        </motion.div>

        {/* Today's Impact */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('forest')}
          className="stitch-card p-4 cursor-pointer hover:border-[#0288D1]"
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Wind className="w-4 h-4 text-[#0288D1]" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Today&apos;s Impact</span>
          </div>
          <div className="text-2xl font-black tabular-nums text-[#01261F]">
            12.4<span className="text-xs font-bold text-gray-500">kg</span>
          </div>
          <div className="text-[11px] font-medium text-gray-500 mt-1">CO₂ saved</div>
        </motion.div>

        {/* Current Streak */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('rewards')}
          className="stitch-card p-4 cursor-pointer hover:border-[#FFD54F]"
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Flame className="w-4 h-4 text-[#D84315]" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Streak</span>
          </div>
          <div className="text-2xl font-black tabular-nums text-[#01261F]">18</div>
          <div className="text-[11px] font-medium text-gray-500 mt-1">days active</div>
        </motion.div>

        {/* Total XP */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('rewards')}
          className="stitch-card p-4 cursor-pointer hover:border-[#C1FF72]"
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Zap className="w-4 h-4 text-[#01261F]" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total XP</span>
          </div>
          <div className="text-2xl font-black tabular-nums text-[#01261F]">2,340</div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-[#01261F] w-3/4 rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* 4. TODAY'S MISSION CARD (Plant 3 Trees + Face Pile + CTA) */}
      <div className="stitch-card p-5 relative overflow-hidden border-2 border-[#C1FF72] bg-gradient-to-br from-white via-[#FBF9F4] to-[#F5F3EE] stitch-lime-glow">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-editorial text-xl font-extrabold text-[#01261F]">Plant 3 Trees</h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5">Let&apos;s add more green to our beautiful planet.</p>
          </div>

          {/* Face Pile */}
          <div className="flex -space-x-2">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop"
              alt="User"
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop"
              alt="User"
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
            />
            <div className="w-7 h-7 rounded-full border-2 border-white bg-[#01261F] text-[#C1FF72] flex items-center justify-center text-[9px] font-black">
              +1.2k
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenMission(todaysMission)}
          className="w-full py-3.5 px-4 stitch-btn-primary font-black text-sm flex items-center justify-center gap-2 shadow-xl mt-2"
        >
          <Trees className="w-4 h-4 text-[#C1FF72]" />
          <span>Complete Mission</span>
        </motion.button>
      </div>

      {/* 5. EXPLORE SECTION (Horizontal Circular Snap-Scroll Action Buttons) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">Explore</h3>
        <div className="flex items-center gap-4 overflow-x-auto pb-2 snap-x hide-scrollbar">
          {/* Action 1: Forest */}
          <button
            onClick={() => onNavigate('forest')}
            className="snap-start flex flex-col items-center gap-1.5 min-w-[72px]"
          >
            <div className="w-14 h-14 rounded-full bg-white stitch-card flex items-center justify-center text-[#01261F] hover:bg-[#C1FF72] transition-colors shadow-sm border border-gray-100">
              <Trees className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#01261F]">Forest</span>
          </button>

          {/* Action 2: Community */}
          <button
            onClick={() => onNavigate('community')}
            className="snap-start flex flex-col items-center gap-1.5 min-w-[72px]"
          >
            <div className="w-14 h-14 rounded-full bg-white stitch-card flex items-center justify-center text-[#0288D1] hover:bg-[#B3E5FC] transition-colors shadow-sm border border-gray-100">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#01261F]">Community</span>
          </button>

          {/* Action 3: Rank */}
          <button
            onClick={() => onNavigate('leaderboard')}
            className="snap-start flex flex-col items-center gap-1.5 min-w-[72px]"
          >
            <div className="w-14 h-14 rounded-full bg-white stitch-card flex items-center justify-center text-[#D84315] hover:bg-[#FFD54F] transition-colors shadow-sm border border-gray-100">
              <Trophy className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#01261F]">Rank</span>
          </button>

          {/* Action 4: Tasks */}
          <button
            onClick={() => onNavigate('forest')}
            className="snap-start flex flex-col items-center gap-1.5 min-w-[72px]"
          >
            <div className="w-14 h-14 rounded-full bg-white stitch-card flex items-center justify-center text-[#01261F] hover:bg-[#C1FF72] transition-colors shadow-sm border border-gray-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#01261F]">Tasks</span>
          </button>

          {/* Action 5: Rewards */}
          <button
            onClick={() => onNavigate('rewards')}
            className="snap-start flex flex-col items-center gap-1.5 min-w-[72px]"
          >
            <div className="w-14 h-14 rounded-full bg-white stitch-card flex items-center justify-center text-[#9C27B0] hover:bg-purple-100 transition-colors shadow-sm border border-gray-100">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#01261F]">Rewards</span>
          </button>
        </div>
      </div>
    </div>
  );
};
