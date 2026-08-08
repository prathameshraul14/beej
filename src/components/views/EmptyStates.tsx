'use client';

import React from 'react';
import { Sprout, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "No Planted Trees Yet",
  description = "Complete your first daily sustainability mission to start growing your virtual digital forest.",
  actionText = "View Today's Missions",
  onAction
}) => {
  return (
    <div className="apple-card p-8 text-center border border-black/5 max-w-sm mx-auto space-y-4 my-8">
      <div className="w-16 h-16 rounded-full bg-[#2E7D32]/10 flex items-center justify-center mx-auto text-[#1B5E20]">
        <Sprout className="w-8 h-8 animate-pulse" />
      </div>

      <div>
        <h3 className="text-base font-extrabold text-[#1A1C19]">{title}</h3>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{description}</p>
      </div>

      {onAction && (
        <button
          onClick={onAction}
          className="py-2.5 px-4 rounded-xl bg-[#1B5E20] text-white font-bold text-xs flex items-center justify-center gap-1.5 mx-auto hover:scale-105 transition-transform"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
