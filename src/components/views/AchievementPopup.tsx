'use client';

import React from 'react';
import { Award, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AchievementPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  xp?: number;
}

export const AchievementPopup: React.FC<AchievementPopupProps> = ({
  isOpen,
  onClose,
  title = "Forest Pioneer Unlocked!",
  xp = 350
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="apple-card p-6 max-w-xs w-full text-center relative border-2 border-[#66BB6A] shadow-2xl bg-gradient-to-b from-white to-[#F8F9F5]"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>

          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#1B5E20] to-[#66BB6A] flex items-center justify-center mx-auto mb-4 shadow-xl shadow-[#2E7D32]/30 animate-bounce">
            <Sparkles className="w-10 h-10 text-[#FFD54F]" />
          </div>

          <span className="text-[10px] font-black uppercase text-[#2E7D32] bg-[#2E7D32]/10 px-3 py-1 rounded-full">
            ACHIEVEMENT UNLOCKED
          </span>

          <h3 className="text-xl font-black text-[#1A1C19] mt-2">{title}</h3>
          <p className="text-xs text-gray-500 mt-1">You reached a new environmental milestone!</p>

          <div className="my-4 p-3 rounded-2xl bg-[#FFD54F]/20 text-[#D84315] font-extrabold text-sm flex items-center justify-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>+{xp} XP Added to Profile</span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#1B5E20] text-white font-bold text-xs shadow-md"
          >
            Awesome!
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
