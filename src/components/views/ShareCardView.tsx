'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/lib/types';
import { LivingEarth } from '../3d/LivingEarth';
import { ArrowLeft, Download, Share2, Sprout, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface ShareCardViewProps {
  user: UserProfile;
  onBack: () => void;
}

export const ShareCardView: React.FC<ShareCardViewProps> = ({ user, onBack }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    setCopied(true);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`https://beej.app/share/${user.username}`);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCard = () => {
    // Generate text/image export file
    const content = `BEEJ 🌱 - ${user.name}'s Eco Impact Story 2026\nTrees Grown: ${user.treesPlanted}\nCO2 Saved: ${user.carbonSaved}kg\nStreak: ${user.currentStreak} days\nLevel: ${user.level}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${user.username}-beej-story-card.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 max-w-md mx-auto flex flex-col justify-between relative overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between z-20">
        <button
          onClick={onBack}
          className="p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold text-[#C1FF72] bg-white/10 px-3 py-1 rounded-full border border-white/20">
          Spotify Wrapped Style Story
        </span>
      </div>

      {/* Spotify Wrapped 9:16 Story Card Component */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="my-auto w-full aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-b from-[#01261F] via-[#1A3C34] to-[#04120f] p-6 relative flex flex-col justify-between border-2 border-[#C1FF72]/40 shadow-2xl stitch-lime-glow"
      >
        {/* Decorative sunlight beam top */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-[#C1FF72]/30 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Sprout className="w-5 h-5 text-[#C1FF72]" />
            </div>
            <div>
              <h3 className="font-editorial text-lg font-black text-white leading-none">Beej</h3>
              <p className="text-[9px] text-[#C1FF72] font-extrabold tracking-wider uppercase">ECO IMPACT STORY</p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#FFD54F]">2026 Edition</span>
        </div>

        {/* Center 3D Earth & User Avatar */}
        <div className="my-auto text-center z-10 space-y-3">
          <div className="w-44 h-44 mx-auto relative">
            <LivingEarth interactive={false} greenLevel={90} className="w-full h-full" />
          </div>

          <div className="w-16 h-16 rounded-full border-2 border-[#C1FF72] overflow-hidden mx-auto shadow-lg -mt-10 relative z-20">
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          </div>

          <div>
            <h2 className="font-editorial text-xl font-black text-white">{user.name}</h2>
            <p className="text-xs font-bold text-[#B3E5FC]">{user.college}</p>
          </div>

          {/* Environmental Metrics Bar */}
          <div className="grid grid-cols-3 gap-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-center">
            <div>
              <div className="text-lg font-black text-[#FFD54F]">{user.treesPlanted}</div>
              <div className="text-[9px] font-bold text-white/70">TREES GROWN</div>
            </div>
            <div>
              <div className="text-lg font-black text-[#B3E5FC]">{user.carbonSaved}kg</div>
              <div className="text-[9px] font-bold text-white/70">CO₂ SAVED</div>
            </div>
            <div>
              <div className="text-lg font-black text-[#C1FF72]">{user.currentStreak}d</div>
              <div className="text-[9px] font-bold text-white/70">ECO STREAK</div>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between z-10">
          <div>
            <p className="text-[11px] font-bold text-white italic">&quot;Every Action Plants Tomorrow.&quot;</p>
            <p className="text-[9px] text-white/60">beej.app • PIXXELHACK 2.0</p>
          </div>

          {/* QR Code Placeholder */}
          <div className="w-10 h-10 bg-white p-1 rounded-lg">
            <div className="w-full h-full bg-[#01261F] rounded flex items-center justify-center text-[7px] font-black text-[#C1FF72] text-center">
              BEEJ QR
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Share Trigger */}
      <div className="z-20 w-full pt-3 flex gap-2">
        <button
          onClick={handleCopyLink}
          className="flex-1 py-3.5 px-4 rounded-2xl bg-white text-[#01261F] font-black text-xs shadow-xl flex items-center justify-center gap-2"
        >
          {copied ? <Check className="w-4 h-4 text-[#01261F]" /> : <Share2 className="w-4 h-4" />}
          <span>{copied ? 'Story Link Copied!' : 'Share Link'}</span>
        </button>

        <button
          onClick={handleDownloadCard}
          className="py-3.5 px-4 rounded-2xl bg-[#C1FF72] text-[#01261F] font-black text-xs shadow-xl flex items-center justify-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
      </div>
    </div>
  );
};
