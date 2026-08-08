'use client';

import React from 'react';
import { Sprout, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface SignInViewProps {
  onSuccess: () => void;
}

export const SignInView: React.FC<SignInViewProps> = ({ onSuccess }) => {
  return (
    <div className="min-h-screen bg-[#F8F9F5] flex flex-col justify-between p-6 max-w-md mx-auto text-[#1A1C19]">
      <div className="my-auto text-center">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#1B5E20] to-[#66BB6A] flex items-center justify-center shadow-xl shadow-[#2E7D32]/25 mx-auto mb-6">
          <Sprout className="w-9 h-9 text-white animate-leaf-glow" />
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#1A1C19]">Welcome to Beej</h2>
        <p className="text-sm font-medium text-gray-500 max-w-xs mx-auto mt-2">
          Sign in to start transforming your everyday eco-actions into a living digital ecosystem.
        </p>
      </div>

      <div className="space-y-3 z-10 w-full">
        {/* Apple Login */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onSuccess}
          className="w-full py-3.5 px-6 rounded-2xl bg-black text-white font-semibold text-sm flex items-center justify-center gap-3 shadow-md"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.14-1.9-14.4-6.08-3.38-2.73-7.3-7.42-11.77-14.07-5.83-8.68-10.4-18.42-13.72-29.21-3.32-10.8-4.98-21.14-4.98-31.04 0-14.18 3.59-26.06 10.77-35.64 7.18-9.58 16.34-14.47 27.48-14.67 4.58 0 9.77 1.15 15.57 3.44 5.8 2.29 9.68 3.44 11.64 3.44 1.74 0 5.67-1.15 11.78-3.44 6.11-2.29 11.1-3.38 14.97-3.26 12.01.6 21.61 5.37 28.8 14.32-10.63 6.43-15.82 15.35-15.57 26.77.25 9.07 3.82 16.74 10.72 23.01 6.9 6.27 15.11 9.76 24.63 10.48-2.29 6.81-5.19 13.55-8.7 20.22zM119.22 30.14c0-7.38 2.68-14.35 8.04-20.91 5.36-6.56 12.11-10.23 20.25-11.01.25 1.09.38 2.07.38 2.95 0 7.37-2.73 14.44-8.19 21.21-5.46 6.77-12.27 10.51-20.43 11.23-.05-.87-.05-2.03-.05-3.47z"/>
          </svg>
          <span>Continue with Apple</span>
        </motion.button>

        {/* Google Login */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onSuccess}
          className="w-full py-3.5 px-6 rounded-2xl bg-white border border-gray-200 text-gray-800 font-semibold text-sm flex items-center justify-center gap-3 shadow-sm hover:bg-gray-50"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continue with Google</span>
        </motion.button>

        {/* Guest Mode */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onSuccess}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#2E7D32]/10 border border-[#2E7D32]/20 text-[#1B5E20] font-bold text-sm flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4 text-[#2E7D32]" />
          <span>Continue as Guest</span>
        </motion.button>
      </div>
    </div>
  );
};
