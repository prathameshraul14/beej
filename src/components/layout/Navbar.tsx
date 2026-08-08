'use client';

import React from 'react';
import { Sprout, Bell, Award } from 'lucide-react';
import { UserProfile } from '@/lib/types';

interface NavbarProps {
  user: UserProfile;
  unreadCount?: number;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  unreadCount = 2,
  onOpenNotifications,
  onOpenProfile
}) => {
  return (
    <header className="sticky top-0 z-40 w-full stitch-glass border-b border-[#01261F]/10 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Brand Logo (Stitch Lumina Style) */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-[#01261F] flex items-center justify-center shadow-md stitch-lime-glow">
            <Sprout className="w-5 h-5 text-[#C1FF72] animate-leaf-glow" />
          </div>
          <div>
            <h1 className="font-editorial text-2xl font-black tracking-tight text-[#01261F] leading-none">Beej</h1>
            <p className="text-[9px] font-extrabold tracking-wider text-gray-500 uppercase mt-0.5">Lumina Eco-Editorial</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Level Pill */}
          <div className="flex items-center gap-1 bg-[#C1FF72] border border-[#01261F]/20 px-3 py-1 rounded-full text-xs font-black text-[#01261F] shadow-xs">
            <Award className="w-3.5 h-3.5 text-[#01261F]" />
            <span>Lvl {user.level}</span>
          </div>

          {/* Notification Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-full hover:bg-black/5 transition-colors text-[#01261F]"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#BA1A1A] rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* User Avatar */}
          <button
            onClick={onOpenProfile}
            className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#C1FF72] shadow-xs hover:scale-105 transition-transform"
          >
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          </button>
        </div>
      </div>
    </header>
  );
};
