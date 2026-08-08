'use client';

import React from 'react';
import { NotificationItem } from '@/lib/types';
import { X, Bell, ShieldCheck, Flame, Trophy, Trees } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          className="w-full max-w-sm bg-[#F8F9F5] h-full shadow-2xl p-5 flex flex-col justify-between text-[#1A1C19]"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#2E7D32]" />
                <h3 className="text-lg font-extrabold">Notifications</h3>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="space-y-3 mt-4">
              {notifications.map(n => (
                <div key={n.id} className="apple-card p-3.5 border border-black/5 flex gap-3 items-start">
                  <div className="p-2 rounded-xl bg-[#2E7D32]/10 text-[#1B5E20] shrink-0 mt-0.5">
                    {n.type === 'mission' ? (
                      <ShieldCheck className="w-4 h-4" />
                    ) : n.type === 'forest' ? (
                      <Trees className="w-4 h-4 text-[#66BB6A]" />
                    ) : (
                      <Trophy className="w-4 h-4 text-[#FFD54F]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1A1C19]">{n.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                    <span className="text-[10px] text-gray-400 font-medium mt-1 block">{n.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#1B5E20] text-white font-bold text-xs"
          >
            Mark All as Read
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
