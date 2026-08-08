'use client';

import React from 'react';
import { Home, Trees, Camera, Users, Award } from 'lucide-react';

export type TabType = 'home' | 'forest' | 'scan' | 'community' | 'rewards';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4 pt-1 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto apple-glass rounded-full px-6 py-2.5 shadow-2xl border border-black/5 flex items-center justify-between">
        {/* Home */}
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'home' ? 'text-[#1B5E20]' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Home</span>
        </button>

        {/* Forest */}
        <button
          onClick={() => onTabChange('forest')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'forest' ? 'text-[#1B5E20]' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Trees className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Forest</span>
        </button>

        {/* Central Beej Scan/Plant Action Button */}
        <button
          onClick={() => onTabChange('scan')}
          className="relative -top-5 w-13 h-13 rounded-full bg-gradient-to-tr from-[#1B5E20] via-[#2E7D32] to-[#66BB6A] p-0.5 shadow-xl shadow-[#2E7D32]/30 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
        >
          <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
            <Camera className="w-6 h-6 text-white" />
          </div>
        </button>

        {/* Community */}
        <button
          onClick={() => onTabChange('community')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'community' ? 'text-[#1B5E20]' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Community</span>
        </button>

        {/* Rewards */}
        <button
          onClick={() => onTabChange('rewards')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'rewards' ? 'text-[#1B5E20]' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Award className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Rewards</span>
        </button>
      </div>
    </nav>
  );
};
