'use client';

import React, { useState } from 'react';
import { Sprout, ChevronRight, ChevronLeft, Award, Trophy, Users, Gift, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OnboardingViewProps {
  onComplete: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0);

  const slides = [
    {
      welcomeTag: "WELCOME TO BEEJ",
      title: "Small Actions.\nBig Change.",
      description: "Every action you take today, creates a greener tomorrow.",
      bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgOL3aDk7M6VfCDgQ8LD_xhab7H0qFpQj9fxC9BDVE0tfNa3aFdvRS6vGsBRqUKU4lP4ETW8I3rbHiKYhDDgxmMu6n-1kQ0K0lBLvM_EWj7_sjG4_pRAtTKjGdSsrlnXFiL9YCLQtvxSy93EaKxvz3_6KMlrd-5pTA0uWM7IxfhAwcRRiqvxyiZCxhImVpGUSJI40C6jqzELQrNr8JrO_Xf0Go3ZOFHhu-6RpV2mymatGOrkm8C1pV"
    },
    {
      welcomeTag: "AI VISION VERIFICATION",
      title: "Every Mission\nPlants a Seed.",
      description: "Your actions today create real impact. One seed grows into a greener tomorrow.",
      bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKJjT5oPTAlTUsqX5XVOdzRQsiHqQ9um57K564jCSHc0uLxGAI7jeiB7FSkTHQrkrVp7grQ9nfpS2SsbUdZ81gFEl7Sf8yCy5iHaEnWPlYSnoEZmydIFrZMz6OrCX6IPI43wEH9lyl7GAz9di4EQ-SdKkvl-paGLc9w0J2WW1tqWzoTF2nFbBASAwIWMCH6MaztJfO6es7F8BqftqP73Xy1hP4m9fmaZnIaSqKwRe0m2FTuTr9pEAu"
    },
    {
      welcomeTag: "IMPACT REPORT",
      title: "Grow Your Own\nLiving Forest.",
      description: "Complete missions, invite friends, join challenges and watch your forest come alive.",
      bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBt-YODqtEFzlbl87WQlcdFciLJ0N1tIpir8wTOu0v75bmVdTFQT3iwqiCz6F5UXSOxuaFQNf8PdUbq7WJVEzr509Z-dzjHvtdOCpsmSRiEBJus9tsNaPics_Lukzp82C1i7MxqUX0y5ErYJm2pmiklnUYh3WvShIXQW6wPWTK1SRbX_ZQydPelOKhvLN-TOycAy0Pu9v09mV4Q7UGiXWV2D-bmiiuu032YNr_oKmh_TEwGz6fOvhh"
    }
  ];

  const featureCards = [
    {
      title: "Challenges",
      desc: "Complete missions and earn rewards.",
      icon: <Trophy className="w-8 h-8 text-[#FFD54F]" />
    },
    {
      title: "Leaderboards",
      desc: "Compete and climb the ranks.",
      icon: <Award className="w-8 h-8 text-[#0288D1]" />
    },
    {
      title: "Friends",
      desc: "Team up and grow forests together.",
      icon: <Users className="w-8 h-8 text-[#01261F]" />
    },
    {
      title: "Rewards",
      desc: "Unlock unique badges and gifts.",
      icon: <Gift className="w-8 h-8 text-[#D84315]" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F4] flex flex-col justify-between relative overflow-hidden max-w-md mx-auto text-[#01261F]">
      {/* Top Header Actions */}
      <div className="absolute top-0 inset-x-0 z-30 flex justify-between items-center px-6 pt-6 pb-2">
        {step > 0 ? (
          <button
            onClick={() => setStep(s => s - 1)}
            className="w-10 h-10 flex items-center justify-center rounded-full stitch-glass text-[#01261F] hover:bg-black/5"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-10 h-10" />
        )}

        <button
          onClick={onComplete}
          className="px-4 py-1.5 rounded-full stitch-glass text-xs font-black text-[#01261F] uppercase tracking-wider hover:bg-black/5 border border-[#01261F]/10 shadow-xs"
        >
          Skip
        </button>
      </div>

      {/* Hero Visual Background Frame */}
      <div className="relative w-full h-[440px] flex-shrink-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slides[step].bgImage}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FBF9F4]/40 to-[#FBF9F4]" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Content Section */}
      <div className="flex-1 flex flex-col items-center justify-between px-6 pb-8 -mt-16 relative z-20 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-sm w-full space-y-3"
          >
            <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-1 rounded-full tracking-widest shadow-xs">
              {slides[step].welcomeTag}
            </span>

            <h1 className="font-editorial text-3xl font-extrabold text-[#01261F] leading-tight whitespace-pre-line tracking-tight">
              {slides[step].title}
            </h1>

            {/* Decorative Divider */}
            <div className="flex items-center justify-center w-full max-w-[180px] mx-auto py-1 opacity-60">
              <div className="h-[1px] flex-1 bg-[#01261F]/30" />
              <Sprout className="w-4 h-4 text-[#01261F] mx-2 animate-leaf-glow" />
              <div className="h-[1px] flex-1 bg-[#01261F]/30" />
            </div>

            <p className="text-sm font-medium text-gray-600 max-w-[280px]">
              {slides[step].description}
            </p>

            {/* Slide 3 Horizontal Feature Cards Carousel */}
            {step === 2 && (
              <div className="w-full flex gap-3 overflow-x-auto pt-3 pb-2 snap-x hide-scrollbar">
                {featureCards.map((card, idx) => (
                  <div
                    key={idx}
                    className="snap-center shrink-0 w-[135px] flex flex-col items-center text-center p-3.5 stitch-card bg-white rounded-2xl shadow-sm border border-gray-100"
                  >
                    <div className="w-12 h-12 mb-2 bg-[#FBF9F4] flex items-center justify-center rounded-2xl">
                      {card.icon}
                    </div>
                    <h3 className="font-editorial text-xs font-black text-[#01261F]">{card.title}</h3>
                    <p className="text-[10px] text-gray-500 font-medium leading-tight mt-1">{card.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Pagination & Navigation Controls */}
        <div className="w-full flex flex-col items-center space-y-5 pt-4">
          {/* Pagination Indicators */}
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-[#01261F] stitch-lime-glow' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Primary Action Button */}
          {step < slides.length - 1 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="w-full h-14 stitch-btn-primary font-black text-sm flex items-center justify-center gap-2 shadow-xl"
            >
              <span>Continue</span>
              <ChevronRight className="w-5 h-5 text-[#C1FF72]" />
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="w-full h-14 stitch-btn-lime font-black text-sm flex items-center justify-center gap-2 shadow-xl"
            >
              <span>Let&apos;s Plant My First Seed</span>
              <Sprout className="w-5 h-5 text-[#01261F]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
