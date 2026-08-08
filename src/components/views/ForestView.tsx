'use client';

import React, { useState } from 'react';
import { PlantedTree } from '@/lib/types';
import { DigitalForest3D, EnvironmentMode, WeatherMode } from '../3d/DigitalForest3D';
import {
  Trees, Wind, Sprout, Share2, Sun, Moon, CloudSun, CloudRain, ShieldCheck,
  Calendar, ArrowRight, BarChart2, Users, CheckCircle2, Lock, X, Sparkles, Activity,
  QrCode, Navigation, Footprints, Eye, ChevronRight, Recycle, Plus, Minus, Heart, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ForestViewProps {
  trees: PlantedTree[];
  onOpenShareCard: () => void;
  onStartMission: () => void;
}

export const ForestView: React.FC<ForestViewProps> = ({
  trees,
  onOpenShareCard,
  onStartMission
}) => {
  // Mode & Environment States
  const [viewMode, setViewMode] = useState<'forest' | 'impact'>('forest');
  const [environment, setEnvironment] = useState<EnvironmentMode>('day');
  const [weather, setWeather] = useState<WeatherMode>('sunny');
  const [selectedTree, setSelectedTree] = useState<PlantedTree | null>(trees[0] || null);

  const totalCarbon = trees.reduce((acc, t) => acc + t.carbonSaved, 0);

  return (
    <div className="pb-36 pt-4 px-4 max-w-md mx-auto space-y-4 text-[#1B1C19] relative">
      {/* 1. TOP HEADER SECTION (Matching Screenshot) */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop"
              alt="Shubham Patil"
              className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-md"
            />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#01261F] border-2 border-white rounded-full" />
          </div>
          <div>
            <h1 className="font-editorial text-xl font-extrabold text-[#01261F] leading-tight">My Forest</h1>
            <p className="text-xs text-gray-500 font-bold">{trees.length} Trees • {totalCarbon.toFixed(1)}k kg CO₂</p>
          </div>
        </div>

        {/* Green Score Pill */}
        <div className="stitch-glass px-4 py-2 rounded-2xl flex flex-col items-center border border-[#01261F]/10 shadow-sm bg-white/90">
          <div className="flex items-center gap-1">
            <Sprout className="w-4 h-4 text-[#01261F]" />
            <span className="text-base font-black text-[#01261F]">4,560</span>
          </div>
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Green Score</span>
        </div>
      </div>

      {/* 2. MODE SWITCHER TABS (3D Forest vs Impact) */}
      <div className="stitch-glass p-1 rounded-full flex border border-[#01261F]/10">
        <button
          onClick={() => setViewMode('forest')}
          className={`flex-1 py-1.5 text-xs font-black rounded-full flex items-center justify-center gap-1 transition-all ${
            viewMode === 'forest' ? 'bg-[#01261F] text-[#C1FF72] shadow-xs' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <Trees className="w-3.5 h-3.5" />
          <span>3D Forest</span>
        </button>

        <button
          onClick={() => setViewMode('impact')}
          className={`flex-1 py-1.5 text-xs font-black rounded-full flex items-center justify-center gap-1 transition-all ${
            viewMode === 'impact' ? 'bg-[#01261F] text-[#C1FF72] shadow-xs' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Impact Analytics</span>
        </button>
      </div>

      {/* 3. MAIN 3D DIGITAL FOREST CONTAINER WITH FLOATING OVERLAYS */}
      {viewMode === 'forest' ? (
        <div className="stitch-card p-2 relative overflow-hidden shadow-2xl border border-[#01261F]/10 min-h-[440px] flex flex-col justify-between">
          {/* Top Atmosphere & Sound Overlay */}
          <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center pointer-events-none">
            <div className="stitch-glass px-3 py-1 rounded-full text-[10px] font-extrabold text-[#01261F] border border-white/40 shadow-sm pointer-events-auto">
              ✨ Tap tree to inspect • Tap butterfly
            </div>
            <div className="flex gap-1.5 pointer-events-auto">
              <button
                onClick={() => setWeather(w => (w === 'sunny' ? 'rain' : 'sunny'))}
                className="p-2 rounded-full stitch-glass text-[#01261F] hover:bg-white/80"
              >
                <CloudRain className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Floating Right Control Icons (Scan, Weather, Center) */}
          <div className="absolute top-16 right-4 z-20 flex flex-col gap-3 items-center">
            <button
              onClick={onStartMission}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="w-12 h-12 rounded-full stitch-glass bg-white/90 flex items-center justify-center text-[#01261F] shadow-lg active:scale-95 transition-all border border-gray-100">
                <QrCode className="w-5 h-5 text-[#01261F]" />
              </div>
              <span className="text-[10px] font-bold text-[#01261F]">Scan</span>
            </button>

            <button
              onClick={() => setWeather(w => (w === 'sunny' ? 'rain' : 'sunny'))}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="w-12 h-12 rounded-full stitch-glass bg-white/90 flex items-center justify-center text-[#01261F] shadow-lg active:scale-95 transition-all border border-gray-100">
                <CloudSun className="w-5 h-5 text-[#01261F]" />
              </div>
              <span className="text-[10px] font-bold text-[#01261F]">Weather</span>
            </button>

            <button
              onClick={() => setEnvironment(e => (e === 'day' ? 'sunset' : e === 'sunset' ? 'night' : 'day'))}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="w-12 h-12 rounded-full stitch-glass bg-white/90 flex items-center justify-center text-[#01261F] shadow-lg active:scale-95 transition-all border border-gray-100">
                <Navigation className="w-5 h-5 text-[#01261F]" />
              </div>
              <span className="text-[10px] font-bold text-[#01261F]">Center</span>
            </button>
          </div>

          {/* 3D WebGL Canvas Component */}
          <div className="w-full h-[400px] relative rounded-2xl overflow-hidden">
            <DigitalForest3D
              trees={trees}
              environment={environment}
              weather={weather}
              onOpenTreeMemory={t => setSelectedTree(t)}
            />
          </div>
        </div>
      ) : (
        /* IMPACT ANALYTICS MODE */
        <div className="stitch-card p-5 space-y-3">
          <h3 className="font-editorial text-base font-bold text-[#01261F]">Carbon Absorption History</h3>
          <div className="h-40 flex items-end justify-between gap-2 pt-6 pb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
              const heights = [40, 65, 30, 85, 50, 95, 70];
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full bg-gray-100 rounded-t-lg h-32 relative flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heights[idx]}%` }}
                      className="w-full bg-gradient-to-t from-[#01261F] to-[#C1FF72] rounded-t-lg"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. SELECTED TREE INSPECTOR DRAWER CARD (Matching Screenshot) */}
      {selectedTree && (
        <div className="stitch-card p-4 bg-white/95 rounded-3xl border border-gray-100 shadow-xl space-y-3 relative">
          <button
            onClick={() => setSelectedTree(null)}
            className="absolute top-3 right-3 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex gap-4 items-center">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-gray-100">
              <img src={selectedTree.memoryImage} alt={selectedTree.species} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1 space-y-1">
              <h2 className="font-editorial text-lg font-extrabold text-[#01261F] leading-tight">
                {selectedTree.species.split(' ')[0]} Tree
              </h2>
              <p className="text-xs text-gray-500 font-medium">Planted on {selectedTree.datePlanted}</p>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0FDF4] rounded-full my-1 border border-green-100">
                <Recycle className="w-3 h-3 text-[#01261F]" />
                <span className="text-[10px] font-extrabold text-[#01261F]">{selectedTree.missionTitle}</span>
              </div>

              {/* Metrics Row */}
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
                <div className="flex items-center gap-1 text-[#01261F]">
                  <Zap className="w-3.5 h-3.5 text-[#01261F]" />
                  <span className="font-extrabold text-xs">{selectedTree.carbonSaved}kg</span>
                </div>
                <div className="w-px h-5 bg-gray-200" />
                <div className="flex items-center gap-1 text-gray-600">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span className="font-extrabold text-xs">Day 18</span>
                </div>
                <div className="w-px h-5 bg-gray-200" />
                <div className="flex items-center gap-1 text-gray-600">
                  <Heart className="w-3.5 h-3.5 text-gray-400" />
                  <span className="font-extrabold text-xs">8 Visits</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. NEXT MILESTONE PROGRESS CARD (Matching Screenshot) */}
      <div className="stitch-card p-4 bg-white rounded-3xl border border-gray-100 shadow-md flex flex-col space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center text-[#01261F]">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial text-sm font-extrabold text-[#01261F]">Next Milestone</h3>
              <p className="text-xs text-gray-500 font-medium">Plant 25 Trees</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-center gap-3 pt-1">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#01261F] rounded-full" style={{ width: '92%' }} />
          </div>
          <span className="text-xs font-black text-[#01261F]">23/25</span>
        </div>
      </div>
    </div>
  );
};
