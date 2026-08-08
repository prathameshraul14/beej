'use client';

import React, { useState } from 'react';
import { Mission } from '@/lib/types';
import { initialMissions } from '@/lib/mockData';
import {
  ArrowLeft, Clock, Wind, Zap, Sprout, ShieldCheck, CheckCircle2, Share2, Bookmark,
  Droplets, Users, Target, Activity, ChevronLeft, ChevronRight, Recycle, Sun, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MissionDetailViewProps {
  mission: Mission;
  onBack: () => void;
  onStartVerify: () => void;
}

export const MissionDetailView: React.FC<MissionDetailViewProps> = ({
  mission: initialMission,
  onBack,
  onStartVerify
}) => {
  // Expanded List of Eco-Missions
  const availableMissions: Mission[] = [
    ...initialMissions,
    {
      id: 'm-5',
      title: 'River Bank Clean-up',
      shortDescription: 'Restore local water bodies by collecting non-biodegradable waste.',
      description: 'Join local environmentalists to remove plastic bottles, bags, and debris from river banks and wetlands.',
      category: 'Community Action',
      difficulty: 'Hard',
      estimatedMinutes: 45,
      xpReward: 500,
      greenScoreReward: 180,
      carbonImpact: 35.0,
      seedReward: 5,
      verificationType: 'AI Image',
      impactExplanation: 'Prevents microplastics from entering aquatic ecosystems and protects freshwater marine life.',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=800',
      popularCount: 1850
    },
    {
      id: 'm-6',
      title: 'Urban Micro-Garden',
      shortDescription: 'Build a small balcony herb or flower sanctuary.',
      description: 'Plant native flowering plants or herbal saplings in pots or recycled containers to boost local pollinator biodiversity.',
      category: 'Tree Plantation',
      difficulty: 'Medium',
      estimatedMinutes: 25,
      xpReward: 320,
      greenScoreReward: 110,
      carbonImpact: 15.0,
      seedReward: 3,
      verificationType: 'AI Image',
      impactExplanation: 'Creates vital urban corridors for bees, butterflies, and songbirds in city neighborhoods.',
      image: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&q=80&w=800',
      popularCount: 1420
    }
  ];

  const [activeMission, setActiveMission] = useState<Mission>(initialMission || availableMissions[0]);

  return (
    <div className="min-h-screen bg-[#FBF9F4] pb-32 max-w-md mx-auto text-[#1B1C19] relative">
      {/* Top Navigation Overlay */}
      <div className="absolute top-4 inset-x-4 flex justify-between items-center z-30">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-sm flex items-center justify-center text-gray-800 hover:bg-white transition-all border border-gray-100"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-sm flex items-center justify-center text-gray-800 hover:bg-white transition-all border border-gray-100">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-sm flex items-center justify-center text-gray-800 hover:bg-white transition-all border border-gray-100">
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Visual Section with Spherical Artwork & Pill Badge */}
      <div className="relative w-full pt-16 pb-4 flex flex-col items-center justify-center bg-gradient-to-b from-white via-[#FBF9F4] to-[#FBF9F4]">
        <div className="relative w-64 h-64 flex items-center justify-center my-2">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[#C1FF72]/30 rounded-full blur-3xl pointer-events-none" />

          {/* Dynamic Mission Image */}
          <img
            src={activeMission.image}
            alt={activeMission.title}
            className="w-56 h-56 object-cover rounded-full shadow-2xl border-4 border-white z-10 transition-all duration-300"
          />
        </div>

        {/* Floating Tag Pill */}
        <div className="z-20 -mt-5">
          <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-gray-100 text-xs font-bold text-[#01261F]">
            <Sprout className="w-4 h-4 text-[#01261F]" />
            <span>Plant. Grow. Impact.</span>
          </div>
        </div>
      </div>

      {/* HORIZONTAL MISSION SELECTOR CAROUSEL */}
      <div className="px-4 py-2 z-20 relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black uppercase text-[#01261F] tracking-wider">
            CHOOSE ECO MISSION ({availableMissions.length})
          </span>
          <span className="text-[10px] font-bold text-gray-400">Swipe to view</span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 snap-x hide-scrollbar">
          {availableMissions.map(m => {
            const isSelected = m.id === activeMission.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveMission(m)}
                className={`snap-start shrink-0 px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all border ${
                  isSelected
                    ? 'bg-[#01261F] text-[#C1FF72] border-[#01261F] shadow-md scale-105'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#C1FF72] animate-ping' : 'bg-gray-300'}`} />
                <span className="truncate max-w-[120px]">{m.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="px-5 space-y-5 z-20 relative">
        {/* Today's Mission & Title Header */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1 text-[#01261F]">
              <Sprout className="w-4 h-4 text-[#01261F]" />
              <span className="text-xs font-bold text-[#01261F]">Active Mission</span>
            </div>
            <div className="bg-[#C1FF72]/40 text-[#01261F] px-3 py-0.5 rounded-full text-xs font-extrabold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeMission.difficulty}</span>
            </div>
          </div>

          <h1 className="font-editorial text-3xl font-extrabold text-[#01261F] leading-tight">
            {activeMission.title}
          </h1>

          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            {activeMission.description}
          </p>
        </div>

        {/* Stat Cards Bento Grid */}
        <div className="grid grid-cols-3 gap-2.5 pt-1">
          {/* Carbon Saved */}
          <div className="stitch-card p-3.5 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between aspect-square">
            <div className="flex items-center gap-1 text-gray-400">
              <Wind className="w-4 h-4 text-[#0288D1]" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 leading-tight">
                Carbon<br />Saved
              </span>
            </div>
            <div className="flex items-baseline gap-0.5 mt-auto">
              <span className="text-2xl font-black text-[#01261F]">{activeMission.carbonImpact}</span>
              <span className="text-xs font-bold text-gray-500">kg</span>
            </div>
          </div>

          {/* Time Estimate */}
          <div className="stitch-card p-3.5 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between aspect-square">
            <div className="flex items-center gap-1 text-gray-400">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 leading-tight">
                Time<br />Estimate
              </span>
            </div>
            <div className="flex items-baseline gap-0.5 mt-auto">
              <span className="text-2xl font-black text-[#01261F]">{activeMission.estimatedMinutes}</span>
              <span className="text-xs font-bold text-gray-500">min</span>
            </div>
          </div>

          {/* Impact Level */}
          <div className="stitch-card p-3.5 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between aspect-square">
            <div className="flex items-center gap-1 text-[#01261F]">
              <Sprout className="w-4 h-4 text-[#01261F]" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 leading-tight">
                Impact
              </span>
            </div>
            <div className="flex items-baseline mt-auto">
              <span className="text-2xl font-black text-[#01261F]">+{activeMission.xpReward}XP</span>
            </div>
          </div>
        </div>

        {/* Growth Section Card */}
        <div className="stitch-card p-4 bg-gradient-to-r from-white via-[#FBF9F4] to-[#C1FF72]/15 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1 max-w-[65%]">
            <h3 className="font-editorial text-base font-bold text-[#01261F]">Your Seed Grows</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              {activeMission.impactExplanation}
            </p>
          </div>

          {/* 3-Stage Progression Visual */}
          <div className="w-16 h-16 rounded-full bg-[#01261F] flex items-center justify-center text-[#C1FF72] shadow-md border-2 border-[#C1FF72]">
            <Sprout className="w-8 h-8 animate-bounce" />
          </div>
        </div>

        {/* Why It Matters Section */}
        <div className="space-y-3 pt-2">
          <h2 className="font-editorial text-lg font-bold text-[#01261F]">Why It Matters</h2>
          <div className="space-y-3">
            {/* Row 1 */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-[#C1FF72]/30 flex items-center justify-center text-[#01261F] shrink-0 mt-0.5">
                <Sprout className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#01261F]">Cleaner Ecosystem</h4>
                <p className="text-xs text-gray-500 font-medium">Absorbs atmospheric greenhouse gases directly.</p>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-[#B3E5FC]/40 flex items-center justify-center text-[#0288D1] shrink-0 mt-0.5">
                <Droplets className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#01261F]">Cooler Microclimate</h4>
                <p className="text-xs text-gray-500 font-medium">Reduces urban heat island effects in cities.</p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-[#FFD54F]/40 flex items-center justify-center text-[#D84315] shrink-0 mt-0.5">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#01261F]">Stronger Communities</h4>
                <p className="text-[#01261F] text-xs font-bold">Earns +{activeMission.seedReward} Seeds & +{activeMission.greenScoreReward} Green Score.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FBF9F4] via-[#FBF9F4]/95 to-transparent z-40 max-w-md mx-auto">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartVerify}
          className="w-full py-4 px-6 stitch-btn-primary font-black text-sm shadow-xl flex items-center justify-center gap-2 rounded-full"
        >
          <span>Complete Mission ({activeMission.title})</span>
          <Sprout className="w-5 h-5 text-[#C1FF72]" />
        </motion.button>
      </div>
    </div>
  );
};
