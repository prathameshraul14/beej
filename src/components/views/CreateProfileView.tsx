'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/lib/types';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface CreateProfileViewProps {
  initialUser: UserProfile;
  onSave: (updatedUser: Partial<UserProfile>) => void;
}

const natureAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
];

export const CreateProfileView: React.FC<CreateProfileViewProps> = ({ initialUser, onSave }) => {
  const [name, setName] = useState(initialUser.name);
  const [college, setCollege] = useState(initialUser.college);
  const [city, setCity] = useState(initialUser.city);
  const [selectedAvatar, setSelectedAvatar] = useState(initialUser.avatar);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Tree Plantation', 'Waste Management']);

  const interestsList = ['Tree Plantation', 'Waste Management', 'Energy Saving', 'Zero Plastic', 'Clean Transit'];

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleContinue = () => {
    onSave({
      name,
      college,
      city,
      avatar: selectedAvatar
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9F5] p-6 max-w-md mx-auto flex flex-col justify-between text-[#1A1C19]">
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-[#2E7D32] bg-[#2E7D32]/10 px-3 py-1 rounded-full w-fit mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 2 of 2</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Create Your Profile</h2>
        <p className="text-xs text-gray-500 mt-1">Set up your eco identity for rankings and community.</p>

        {/* Avatar Selector */}
        <div className="my-6 text-center">
          <div className="w-24 h-24 rounded-full border-4 border-[#66BB6A] overflow-hidden mx-auto shadow-lg mb-3">
            <img src={selectedAvatar} alt="Selected Avatar" className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-semibold text-gray-400 mb-3">Select Nature Avatar</p>
          <div className="flex justify-center gap-3">
            {natureAvatars.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedAvatar(img)}
                className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                  selectedAvatar === img ? 'border-[#2E7D32] scale-110 shadow-md' : 'border-transparent opacity-60'
                }`}
              >
                <img src={img} alt="Avatar option" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white border border-black/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">College / University</label>
            <input
              type="text"
              value={college}
              onChange={e => setCollege(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white border border-black/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">City</label>
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white border border-black/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-2">Eco Interests</label>
            <div className="flex flex-wrap gap-2">
              {interestsList.map(interest => {
                const active = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-[#1B5E20] text-white shadow-sm'
                        : 'bg-white text-gray-600 border border-gray-200'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    <span>{interest}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 z-10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          className="w-full py-4 px-6 rounded-2xl bg-[#1B5E20] text-white font-bold text-base shadow-xl shadow-[#1B5E20]/25 flex items-center justify-center gap-2"
        >
          <span>Complete Profile & Start</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};
