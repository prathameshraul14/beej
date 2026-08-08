'use client';

import React, { useState } from 'react';
import { LeaderboardEntry } from '@/lib/types';
import { Trophy, Medal, Flame, Share2, TrendingUp, ChevronRight, ArrowUp, ArrowDown, Calendar, School, Building, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  onOpenShareCard: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ entries: initialEntries, onOpenShareCard }) => {
  const [tab, setTab] = useState<'weekly' | 'monthly' | 'college' | 'city'>('weekly');

  return (
    <div className="pb-32 pt-4 px-4 max-w-md mx-auto space-y-5 text-[#01261F]">
      {/* 1. HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full tracking-wider shadow-xs">
              REAL-TIME RANKINGS
            </span>
          </div>
          <h1 className="font-editorial text-3xl font-extrabold tracking-tight text-[#01261F] flex items-center gap-2">
            Leaderboard <Sprout className="w-5 h-5 text-[#01261F]" />
          </h1>
          <p className="text-xs text-gray-500 font-medium">Compete. Inspire. Create a greener tomorrow.</p>
        </div>

        <button
          onClick={onOpenShareCard}
          className="stitch-glass px-3.5 py-2 rounded-full flex items-center gap-1.5 text-xs font-bold text-[#01261F] hover:scale-105 transition-transform border border-[#01261F]/10 shadow-xs"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>
      </div>

      {/* 2. HORIZONTAL TABS BAR */}
      <div className="flex gap-2 overflow-x-auto pb-1 snap-x hide-scrollbar">
        {(
          [
            { id: 'weekly', label: 'Weekly', icon: <Calendar className="w-3.5 h-3.5" /> },
            { id: 'monthly', label: 'Monthly', icon: <TrendingUp className="w-3.5 h-3.5" /> },
            { id: 'college', label: 'College', icon: <School className="w-3.5 h-3.5" /> },
            { id: 'city', label: 'City', icon: <Building className="w-3.5 h-3.5" /> }
          ] as const
        ).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`snap-start shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
              tab === t.id
                ? 'bg-[#01261F] text-[#C1FF72] shadow-xs'
                : 'stitch-card text-gray-600 hover:text-gray-900 border border-gray-100'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* 3. RANK TIMER BAR */}
      <div className="stitch-glass p-2.5 rounded-2xl flex items-center justify-between text-xs font-bold text-gray-600 border border-[#01261F]/10">
        <span className="flex items-center gap-1.5 text-[#01261F]">
          <Trophy className="w-4 h-4 text-[#FFD54F]" />
          Rank updates in 06h 18m 24s
        </span>
        <span className="text-[10px] uppercase tracking-wider bg-[#C1FF72] text-[#01261F] px-2.5 py-0.5 rounded-full font-black">
          THIS WEEK
        </span>
      </div>

      {/* 4. HERO PODIUM SECTION (Top 3 Champions) */}
      <div className="stitch-card p-5 relative overflow-hidden bg-gradient-to-b from-white via-[#FBF9F4] to-[#F5F3EE] border border-[#01261F]/10 text-center">
        <h3 className="font-editorial text-xs font-black text-gray-400 uppercase tracking-wider mb-6">
          COEP Tech Campus Sustainability Top Champions
        </h3>

        <div className="flex justify-center items-end gap-3 h-48 mb-2">
          {/* #2 Rank (Silver) */}
          <div className="flex flex-col items-center flex-1">
            <div className="w-13 h-13 rounded-full border-2 border-slate-300 overflow-hidden shadow-md mb-2">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop"
                alt="Ananya Singh"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-black text-[#01261F] truncate max-w-[80px]">Ananya</span>
            <div className="flex items-center gap-0.5 text-[10px] font-extrabold text-[#0288D1]">
              <Sprout className="w-3 h-3" /> 9,850
            </div>
            <div className="w-full h-24 bg-gradient-to-t from-slate-300 to-slate-200 rounded-t-2xl mt-2 flex items-center justify-center font-black text-slate-700 text-lg shadow-inner">
              2
            </div>
          </div>

          {/* #1 Rank (Gold) */}
          <div className="flex flex-col items-center flex-1">
            <div className="w-16 h-16 rounded-full border-4 border-[#FFD54F] overflow-hidden shadow-xl mb-2 relative">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop"
                alt="Rohan Mehta"
                className="w-full h-full object-cover"
              />
              <Trophy className="w-5 h-5 text-[#FFD54F] absolute bottom-0 right-0 bg-[#01261F] rounded-full p-1 border border-white" />
            </div>
            <span className="text-xs font-black text-[#01261F] truncate max-w-[90px]">Rohan M.</span>
            <div className="flex items-center gap-0.5 text-[10px] font-black text-[#01261F]">
              <Sprout className="w-3 h-3 text-[#01261F]" /> 12,450
            </div>
            <div className="w-full h-32 bg-gradient-to-t from-[#FFD54F] to-[#FFE082] rounded-t-2xl mt-2 flex items-center justify-center font-black text-[#D84315] text-2xl shadow-inner">
              1
            </div>
          </div>

          {/* #3 Rank (Bronze) */}
          <div className="flex flex-col items-center flex-1">
            <div className="w-13 h-13 rounded-full border-2 border-amber-600 overflow-hidden shadow-md mb-2">
              <img
                src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop"
                alt="Arjun Verma"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-black text-[#01261F] truncate max-w-[80px]">Arjun</span>
            <div className="flex items-center gap-0.5 text-[10px] font-extrabold text-gray-500">
              <Sprout className="w-3 h-3" /> 8,230
            </div>
            <div className="w-full h-20 bg-gradient-to-t from-amber-600/60 to-amber-500/40 rounded-t-2xl mt-2 flex items-center justify-center font-black text-amber-900 text-base shadow-inner">
              3
            </div>
          </div>
        </div>
      </div>

      {/* 5. CURRENT USER RANK SUMMARY CARD */}
      <div className="stitch-card p-4 bg-white border border-gray-100 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3 border-r border-gray-100 pr-4 flex-1">
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Your Rank</span>
            <div className="flex items-center gap-1.5 text-2xl font-black text-[#01261F] mt-0.5">
              <span>#4</span>
              <span className="text-xs font-black text-[#01261F] bg-[#C1FF72] px-2 py-0.5 rounded-full flex items-center gap-0.5">
                <ArrowUp className="w-3 h-3" /> 2
              </span>
            </div>
            <span className="text-[10px] font-bold text-gray-400">Top 5%</span>
          </div>
        </div>

        <div className="pl-4 flex-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Green Score</span>
          <div className="text-2xl font-black text-[#01261F] mt-0.5">7,840</div>
          <span className="text-[10px] font-bold text-[#01261F]">+560 this week</span>
        </div>
      </div>

      {/* 6. RANKED LIST ROWS */}
      <div className="space-y-2">
        {/* Row #4 (Current User - Highlighted) */}
        <div className="stitch-card p-3 flex items-center justify-between border-2 border-[#C1FF72] bg-[#C1FF72]/15 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-[#01261F] w-5 text-center">#4</span>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop"
              alt="Shubham Patil"
              className="w-10 h-10 rounded-full object-cover border border-white"
            />
            <div>
              <h4 className="text-xs font-extrabold text-[#01261F]">
                Shubham Patil <span className="text-[10px] font-black text-[#01261F] bg-[#C1FF72] px-1.5 py-0.5 rounded-md ml-1">You</span>
              </h4>
              <p className="text-[10px] text-gray-500 font-bold">COEP Tech Technological University</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-black text-[#01261F]">7,840 pts</span>
            <span className="text-[10px] text-gray-400 block font-bold">23 trees</span>
          </div>
        </div>

        {/* Row #5 */}
        <div className="stitch-card p-3 flex items-center justify-between border border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-gray-400 w-5 text-center">#5</span>
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop"
              alt="Kavya Nair"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h4 className="text-xs font-bold text-[#01261F]">Kavya Nair</h4>
              <p className="text-[10px] text-gray-500 font-medium">VJTI Mumbai</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-black text-gray-700">7,210 pts</span>
            <span className="text-[10px] text-gray-400 block">19 trees</span>
          </div>
        </div>

        {/* Row #6 */}
        <div className="stitch-card p-3 flex items-center justify-between border border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-gray-400 w-5 text-center">#6</span>
            <img
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop"
              alt="Aditya Rao"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h4 className="text-xs font-bold text-[#01261F]">Aditya Rao</h4>
              <p className="text-[10px] text-gray-500 font-medium">PICT Pune</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-black text-gray-700">6,580 pts</span>
            <span className="text-[10px] text-gray-400 block">15 trees</span>
          </div>
        </div>
      </div>
    </div>
  );
};
