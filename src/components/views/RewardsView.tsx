'use client';

import React, { useState } from 'react';
import { Achievement } from '@/lib/types';
import { Award, Lock, Sparkles, CheckCircle2, ShieldCheck, Star, Trees, Wind, Check, X, Share2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RewardsViewProps {
  achievements: Achievement[];
}

export const RewardsView: React.FC<RewardsViewProps> = ({ achievements: initialAchievements }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'trees' | 'animals' | 'impact' | 'special'>('all');
  const [selectedAchievement, setSelectedAchievement] = useState<any | null>(null);

  const achievementDetails = [
    {
      id: 'earth-hero',
      title: 'Earth Hero',
      rarity: 'LEGENDARY',
      badgeColor: 'bg-[#FFD54F] text-[#D84315]',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop',
      description: 'Awarded to eco-warriors who complete 50 verified environmental missions across campus and community drives.',
      progressText: '50 / 50 Completed',
      progressPercent: 100,
      isUnlocked: true,
      unlockedDate: 'Unlocked 2 Apr 2026',
      xpReward: '+500 XP',
      seedReward: '+10 Seeds',
      impactText: 'Avoided 68.2 kg CO₂ emissions through active tree planting and e-waste recycling.'
    },
    {
      id: 'ocean-protector',
      title: 'Ocean Protector',
      rarity: 'EPIC',
      badgeColor: 'bg-purple-100 text-purple-800',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&auto=format&fit=crop',
      description: 'Earned by organizing or participating in water body cleanup drives and river plastic removal initiatives.',
      progressText: '7 / 10 Water Bodies Cleaned',
      progressPercent: 70,
      isUnlocked: false,
      unlockedDate: 'In Progress (70%)',
      xpReward: '+350 XP',
      seedReward: '+5 Seeds',
      impactText: 'Cleaned 7 local river banks and removed over 42kg of non-biodegradable plastics.'
    },
    {
      id: 'wildlife-friend',
      title: 'Wildlife Friend',
      rarity: 'RARE',
      badgeColor: 'bg-blue-100 text-blue-800',
      image: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=800&auto=format&fit=crop',
      description: 'Granted to individuals who create biodiversity havens, bird feeders, and urban micro-habitats.',
      progressText: '14 / 20 Species Protected',
      progressPercent: 70,
      isUnlocked: false,
      unlockedDate: 'In Progress (70%)',
      xpReward: '+250 XP',
      seedReward: '+3 Seeds',
      impactText: 'Installed 14 bird shelters and planted native nectar flora across Pune.'
    },
    {
      id: 'century-planter',
      title: 'Century Planter',
      rarity: 'LOCKED',
      badgeColor: 'bg-gray-200 text-gray-700',
      image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&auto=format&fit=crop',
      description: 'The ultimate honor for planting and nurturing 1,000 real trees in certified reforestation projects.',
      progressText: '312 / 1000 Trees Planted',
      progressPercent: 31,
      isUnlocked: false,
      unlockedDate: 'Locked (31%)',
      xpReward: '+2,500 XP',
      seedReward: '+50 Seeds',
      impactText: 'Will permanently offset 1.2 metric tons of carbon annually upon milestone completion.'
    },
    {
      id: 'forest-guardian',
      title: 'Forest Guardian',
      rarity: 'SIGNATURE',
      badgeColor: 'bg-[#01261F] text-[#C1FF72]',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop',
      description: 'You planted 100 trees and built a flourishing 3D living ecosystem!',
      progressText: '100 / 100 Completed',
      progressPercent: 100,
      isUnlocked: true,
      unlockedDate: 'Unlocked 15 Jan 2026',
      xpReward: '+2,100 XP',
      seedReward: '+20 Seeds',
      impactText: 'Absorbs 120.4 kg CO₂ saved annually with active 3D forest growth status.'
    }
  ];

  return (
    <div className="pb-32 pt-4 px-4 max-w-md mx-auto space-y-5 text-[#01261F]">
      {/* 1. HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full tracking-wider shadow-xs">
            ECO MILESTONES
          </span>
          <h1 className="font-editorial text-3xl font-extrabold tracking-tight text-[#01261F] mt-0.5 flex items-center gap-2">
            Achievements <Sparkles className="w-5 h-5 text-[#01261F]" />
          </h1>
          <p className="text-xs text-gray-500 font-medium">Click any achievement card to view sub-page details.</p>
        </div>
      </div>

      {/* 2. SIGNATURE FEATURED ACHIEVEMENT CARD (Clickable) */}
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={() => setSelectedAchievement(achievementDetails[4])}
        className="stitch-card p-5 relative overflow-hidden bg-gradient-to-b from-white via-[#FBF9F4] to-[#F5F3EE] border-2 border-[#C1FF72] stitch-lime-glow text-center space-y-3 cursor-pointer hover:shadow-xl transition-all"
      >
        <div className="w-48 h-48 mx-auto relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[#C1FF72]/30 rounded-full blur-2xl animate-pulse" />
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&auto=format&fit=crop"
            alt="Forest Guardian"
            className="w-full h-full object-cover rounded-full shadow-2xl z-10 border-4 border-white"
          />
        </div>

        <div className="inline-flex items-center gap-1.5 bg-[#01261F] text-[#C1FF72] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" />
          <span>SIGNATURE ACHIEVEMENT</span>
        </div>

        <h2 className="font-editorial text-2xl font-black text-[#01261F] flex items-center justify-center gap-1.5">
          Forest Guardian <CheckCircle2 className="w-5 h-5 text-[#01261F]" />
        </h2>

        <p className="text-xs text-gray-600 font-medium max-w-xs mx-auto">
          You planted 100 trees and made a real impact. Click to view sub-page detail.
        </p>

        {/* Progress Bar */}
        <div className="max-w-[260px] mx-auto space-y-1.5">
          <div className="flex justify-between items-center text-xs font-black text-[#01261F]">
            <span>100 / 100 Completed</span>
            <Check className="w-4 h-4 text-[#01261F]" />
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#01261F] w-full rounded-full" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-200 text-center">
          <div>
            <div className="flex items-center justify-center gap-1 text-[#01261F] font-black text-sm">
              <Trees className="w-4 h-4" /> 100
            </div>
            <span className="text-[9px] font-bold text-gray-400 uppercase">TREES PLANTED</span>
          </div>
          <div className="border-x border-gray-200">
            <div className="flex items-center justify-center gap-1 text-[#0288D1] font-black text-sm">
              <Wind className="w-4 h-4" /> 120.4kg
            </div>
            <span className="text-[9px] font-bold text-gray-400 uppercase">CO₂ SAVED</span>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-[#01261F] font-black text-sm">
              <Star className="w-4 h-4 text-[#FFD54F]" /> 2.1k
            </div>
            <span className="text-[9px] font-bold text-gray-400 uppercase">XP EARNED</span>
          </div>
        </div>
      </motion.div>

      {/* 3. CATEGORY FILTER PILLS */}
      <div className="flex gap-2 overflow-x-auto pb-1 snap-x hide-scrollbar">
        {(['all', 'trees', 'animals', 'impact', 'special'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`snap-start shrink-0 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              activeCategory === cat
                ? 'bg-[#01261F] text-[#C1FF72] shadow-xs'
                : 'stitch-card text-gray-500 hover:text-gray-900 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. ACHIEVEMENTS GRID CARDS (All Clickable to Sub-Page) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Card 1: Earth Hero */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => setSelectedAchievement(achievementDetails[0])}
          className="stitch-card p-3.5 border-2 border-[#FFD54F] bg-white shadow-md relative flex flex-col justify-between cursor-pointer hover:border-[#01261F]"
        >
          <span className="bg-[#FFD54F] text-[#D84315] font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider w-max mb-2">
            LEGENDARY
          </span>
          <div className="w-full aspect-square rounded-xl overflow-hidden mb-2">
            <img
              src={achievementDetails[0].image}
              alt="Earth Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="font-editorial text-xs font-black text-[#01261F]">Earth Hero</h3>
            <p className="text-[10px] text-gray-500 font-medium">Complete 50 missions</p>
          </div>
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100 text-[10px] font-bold text-[#01261F]">
            <span>Unlocked 2 Apr</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-[#01261F]" />
          </div>
        </motion.div>

        {/* Card 2: Ocean Protector */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => setSelectedAchievement(achievementDetails[1])}
          className="stitch-card p-3.5 border border-purple-200 bg-white shadow-md relative flex flex-col justify-between cursor-pointer hover:border-[#01261F]"
        >
          <span className="bg-purple-100 text-purple-800 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider w-max mb-2">
            EPIC
          </span>
          <div className="w-full aspect-square rounded-xl overflow-hidden mb-2">
            <img
              src={achievementDetails[1].image}
              alt="Ocean Protector"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="font-editorial text-xs font-black text-[#01261F]">Ocean Protector</h3>
            <p className="text-[10px] text-gray-500 font-medium">Clean 10 water bodies</p>
          </div>
          <div className="space-y-1 mt-2 pt-2 border-t border-gray-100">
            <div className="flex justify-between text-[10px] font-bold text-gray-500">
              <span>Progress</span>
              <span>7/10</span>
            </div>
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#0288D1] w-[70%] rounded-full" />
            </div>
          </div>
        </motion.div>

        {/* Card 3: Wildlife Friend */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => setSelectedAchievement(achievementDetails[2])}
          className="stitch-card p-3.5 border border-blue-200 bg-white shadow-md relative flex flex-col justify-between cursor-pointer hover:border-[#01261F]"
        >
          <span className="bg-blue-100 text-blue-800 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider w-max mb-2">
            RARE
          </span>
          <div className="w-full aspect-square rounded-xl overflow-hidden mb-2">
            <img
              src={achievementDetails[2].image}
              alt="Wildlife Friend"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="font-editorial text-xs font-black text-[#01261F]">Wildlife Friend</h3>
            <p className="text-[10px] text-gray-500 font-medium">Protect 20 species</p>
          </div>
          <div className="space-y-1 mt-2 pt-2 border-t border-gray-100">
            <div className="flex justify-between text-[10px] font-bold text-gray-500">
              <span>Progress</span>
              <span>14/20</span>
            </div>
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#01261F] w-[70%] rounded-full" />
            </div>
          </div>
        </motion.div>

        {/* Card 4: Century Planter */}
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => setSelectedAchievement(achievementDetails[3])}
          className="stitch-card p-3.5 border border-gray-200 bg-gray-50 opacity-85 relative flex flex-col justify-between cursor-pointer hover:border-[#01261F]"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="bg-gray-200 text-gray-700 font-black text-[9px] px-2 py-0.5 rounded-full uppercase">
              LOCKED
            </span>
            <Lock className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 grayscale">
            <img
              src={achievementDetails[3].image}
              alt="Century Planter"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="font-editorial text-xs font-black text-[#01261F]">Century Planter</h3>
            <p className="text-[10px] text-gray-500 font-medium">Plant 1,000 trees</p>
          </div>
          <div className="space-y-1 mt-2 pt-2 border-t border-gray-200">
            <div className="flex justify-between text-[10px] font-bold text-gray-500">
              <span>312 / 1000</span>
              <span>31%</span>
            </div>
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gray-400 w-[31%] rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* 5. ACHIEVEMENT SUB-PAGE MODAL / DRAWER */}
      <AnimatePresence>
        {selectedAchievement && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="stitch-card p-6 max-w-sm w-full space-y-4 relative border-2 border-[#C1FF72] bg-white shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-[#01261F] z-10"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Rarity & Title */}
              <div className="text-center space-y-1">
                <span className={`text-[10px] font-black uppercase px-3 py-0.5 rounded-full inline-block ${selectedAchievement.badgeColor}`}>
                  {selectedAchievement.rarity} BADGE
                </span>
                <h2 className="font-editorial text-2xl font-black text-[#01261F]">{selectedAchievement.title}</h2>
                <p className="text-xs text-gray-500 font-bold">{selectedAchievement.unlockedDate}</p>
              </div>

              {/* High-Res Hero Image */}
              <div className="w-full h-48 rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img src={selectedAchievement.image} alt={selectedAchievement.title} className="w-full h-full object-cover" />
              </div>

              {/* Description & Impact Breakdown */}
              <div className="space-y-2 text-xs font-medium text-gray-700 bg-[#FBF9F4] p-3.5 rounded-2xl border border-gray-100">
                <p className="leading-relaxed font-bold text-[#01261F]">{selectedAchievement.description}</p>
                <div className="pt-2 border-t border-gray-200 flex justify-between text-[11px] font-extrabold text-[#0288D1]">
                  <span>Environmental Impact:</span>
                  <span>{selectedAchievement.impactText}</span>
                </div>
              </div>

              {/* Rewards Unlocked */}
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-black">
                <div className="p-3 bg-[#C1FF72]/20 rounded-2xl border border-[#01261F]/10">
                  <span className="text-gray-500 block text-[9px] uppercase">XP REWARD</span>
                  <span className="text-base text-[#01261F]">{selectedAchievement.xpReward}</span>
                </div>
                <div className="p-3 bg-[#B3E5FC]/30 rounded-2xl border border-blue-200">
                  <span className="text-gray-500 block text-[9px] uppercase">SEED REWARD</span>
                  <span className="text-base text-[#0288D1]">{selectedAchievement.seedReward}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setSelectedAchievement(null)}
                className="w-full py-3.5 stitch-btn-primary font-black text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>{selectedAchievement.isUnlocked ? 'Share Achievement Badge' : 'View Mission Requirements'}</span>
                <ArrowRight className="w-4 h-4 text-[#C1FF72]" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
