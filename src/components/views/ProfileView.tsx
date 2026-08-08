'use client';

import React from 'react';
import { UserProfile } from '@/lib/types';
import { Settings, Share2, Award, Flame, Trees, Wind, MapPin, GraduationCap } from 'lucide-react';
import { LivingEarth } from '../3d/LivingEarth';

interface ProfileViewProps {
  user: UserProfile;
  onOpenSettings: () => void;
  onOpenShareCard: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onOpenSettings,
  onOpenShareCard
}) => {
  return (
    <div className="pb-36 pt-4 px-4 max-w-md mx-auto space-y-4 text-[#1B1C19]">
      {/* Top Action Header with Spacing to Prevent Sticky Header Overlap */}
      <div className="flex justify-between items-center pt-2">
        <span className="text-xs font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-1 rounded-full shadow-xs">
          ECO IDENTITY
        </span>

        <div className="flex gap-2">
          <button
            onClick={onOpenShareCard}
            className="p-2.5 rounded-2xl stitch-glass text-gray-700 hover:bg-black/5"
          >
            <Share2 className="w-4 h-4 text-[#01261F]" />
          </button>
          <button
            onClick={onOpenSettings}
            className="p-2.5 rounded-2xl stitch-glass text-gray-700 hover:bg-black/5"
          >
            <Settings className="w-4 h-4 text-[#01261F]" />
          </button>
        </div>
      </div>

      {/* Profile Info Header */}
      <div className="stitch-card p-5 text-center relative overflow-hidden bg-gradient-to-b from-white via-[#FBF9F4] to-[#F0EEE9]">
        <div className="w-24 h-24 rounded-full border-4 border-[#C1FF72] overflow-hidden mx-auto shadow-xl mb-3 relative stitch-lime-glow">
          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
        </div>

        <h2 className="font-editorial text-2xl font-black text-[#01261F]">{user.name}</h2>
        <p className="text-xs font-bold text-gray-400">{user.username}</p>
        <p className="text-xs text-gray-600 font-medium max-w-xs mx-auto mt-2">{user.bio}</p>

        <div className="flex justify-center gap-4 mt-3 text-xs font-bold text-gray-600">
          <span className="flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-[#01261F]" />
            {user.college}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#0288D1]" />
            {user.city}
          </span>
        </div>
      </div>

      {/* Mini Living Earth Preview Container (Aspect ratio fixed) */}
      <div className="stitch-card p-4 flex items-center gap-4 border border-[#01261F]/10">
        <div className="w-20 h-20 min-w-[80px] rounded-2xl overflow-hidden bg-[#01261F]/5 flex items-center justify-center p-1">
          <LivingEarth interactive={false} greenLevel={user.greenScore / 10} className="w-full h-full" />
        </div>
        <div>
          <h4 className="font-editorial text-base font-bold text-[#01261F]">Personal Planet</h4>
          <p className="text-xs text-gray-500 font-medium">Green Score: {user.greenScore} pts</p>
          <span className="text-[10px] font-black text-[#01261F] bg-[#C1FF72] px-2.5 py-0.5 rounded-full inline-block mt-1.5 shadow-xs">
            Flourishing Ecosystem
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="stitch-card p-4">
          <Trees className="w-5 h-5 text-[#01261F] mb-1" />
          <div className="text-xl font-black tabular-nums text-[#01261F]">{user.treesPlanted}</div>
          <div className="text-xs font-bold text-gray-500">Trees Planted</div>
        </div>

        <div className="stitch-card p-4">
          <Wind className="w-5 h-5 text-[#0288D1] mb-1" />
          <div className="text-xl font-black tabular-nums text-[#01261F]">{user.carbonSaved} kg</div>
          <div className="text-xs font-bold text-gray-500">Carbon Saved</div>
        </div>

        <div className="stitch-card p-4">
          <Flame className="w-5 h-5 text-[#D84315] mb-1" />
          <div className="text-xl font-black tabular-nums text-[#01261F]">{user.currentStreak} days</div>
          <div className="text-xs font-bold text-gray-500">Current Streak</div>
        </div>

        <div className="stitch-card p-4">
          <Award className="w-5 h-5 text-[#FFD54F] mb-1" />
          <div className="text-xl font-black tabular-nums text-[#01261F]">Level {user.level}</div>
          <div className="text-xs font-bold text-gray-500">{user.xp} Total XP</div>
        </div>
      </div>
    </div>
  );
};
