'use client';

import React from 'react';
import { LivingEarth } from '../3d/LivingEarth';
import { Sprout, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface SplashViewProps {
  onContinue: () => void;
}

export const SplashView: React.FC<SplashViewProps> = ({ onContinue }) => {
  return (
    <div className="relative min-h-screen bg-[#F8F9F5] flex flex-col justify-between p-6 overflow-hidden text-[#1A1C19]">
      {/* Sunlight glow effect top left */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-[#FFD54F]/30 via-[#66BB6A]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Tag */}
      <div className="flex justify-between items-center z-10">
        <span className="text-xs font-bold tracking-widest uppercase text-[#2E7D32] bg-[#2E7D32]/10 px-3 py-1 rounded-full border border-[#2E7D32]/20">
          PIXXELHACK 2.0 • CodeBros
        </span>
        <span className="text-xs font-semibold text-gray-400">v2.0 Webathon</span>
      </div>

      {/* Centerpiece 3D Earth */}
      <div className="my-auto flex flex-col items-center justify-center relative">
        <div className="w-80 h-80 relative">
          <LivingEarth interactive={false} greenLevel={90} className="w-full h-full" />
        </div>

        {/* Logo & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6 z-10"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1B5E20] to-[#66BB6A] flex items-center justify-center shadow-lg shadow-[#2E7D32]/20">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1A1C19]">Beej</h1>
          </div>
          <p className="text-base font-semibold text-[#2E7D32]">Every Action Plants Tomorrow.</p>
          <p className="text-xs text-gray-500 max-w-xs mt-2">
            Transform everyday sustainable actions into a living 3D digital ecosystem.
          </p>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <div className="z-10 w-full max-w-md mx-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white font-bold text-base shadow-xl shadow-[#2E7D32]/25 flex items-center justify-center gap-2"
        >
          <span>Launch Platform</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};
