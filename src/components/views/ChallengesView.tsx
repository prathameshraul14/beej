'use client';

import React from 'react';
import { Challenge } from '@/lib/types';
import { Trophy, Clock, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChallengesViewProps {
  challenges: Challenge[];
}

export const ChallengesView: React.FC<ChallengesViewProps> = ({ challenges }) => {
  return (
    <div className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-4 text-[#1A1C19]">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-[#2E7D32] bg-[#2E7D32]/10 px-2.5 py-0.5 rounded-full">
          COLLECTIVE ECO SPRINTS
        </span>
        <h2 className="text-2xl font-black tracking-tight text-[#1A1C19] mt-0.5">Community Challenges</h2>
      </div>

      {/* Challenge Cards */}
      <div className="space-y-4">
        {challenges.map(c => {
          const progressPercent = Math.min(100, Math.round((c.currentProgress / c.targetGoal) * 100));

          return (
            <div key={c.id} className="apple-card p-5 border border-black/5 space-y-3">
              {/* Top Type Badge */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1B5E20] text-white uppercase">
                  {c.type} Challenge
                </span>
                <span className="text-xs font-bold text-[#D84315] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Ends in {c.endsInHours}h</span>
                </span>
              </div>

              <div className="w-full h-36 rounded-2xl overflow-hidden border border-black/5 relative">
                <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#B3E5FC]" />
                  <span>{c.participantsCount.toLocaleString()} Participants</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1A1C19]">{c.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{c.description}</p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Sprint Progress</span>
                  <span className="text-[#2E7D32]">
                    {c.currentProgress.toLocaleString()} / {c.targetGoal.toLocaleString()} ({progressPercent}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1B5E20] to-[#66BB6A] rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Reward pill & Join action */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFD54F] bg-[#1B5E20] px-3 py-1.5 rounded-xl">
                  <Trophy className="w-4 h-4 text-[#FFD54F]" />
                  <span>+{c.rewardXP} XP • {c.rewardBadge}</span>
                </div>

                <button className="py-2 px-4 rounded-xl bg-[#2E7D32] text-white font-bold text-xs flex items-center gap-1 hover:scale-105 transition-transform">
                  <span>Join Challenge</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
