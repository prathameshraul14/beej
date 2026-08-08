'use client';

import React, { useEffect, useState } from 'react';
import { StructuredVerificationResult } from '@/lib/aiVisionEngine';
import { ArrowLeft, History, ShieldCheck, XCircle, CheckCircle2, RefreshCw } from 'lucide-react';

interface VerificationHistoryViewProps {
  onBack: () => void;
  onRetryMission: () => void;
}

export const VerificationHistoryView: React.FC<VerificationHistoryViewProps> = ({
  onBack,
  onRetryMission
}) => {
  const [history, setHistory] = useState<StructuredVerificationResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch('/api/v1/verify/history');
        const json = await res.json();
        if (json.success) {
          setHistory(json.data.history || []);
        }
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9F5] p-4 max-w-md mx-auto space-y-4 text-[#1A1C19]">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2.5 rounded-2xl apple-glass text-gray-700 hover:bg-black/5">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-extrabold text-[#1A1C19]">AI Verification History</h2>
          <p className="text-xs text-gray-500 font-medium">Audit logs of all submitted mission evidence</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-xs text-gray-500 font-bold">Loading audit logs...</div>
      ) : history.length === 0 ? (
        <div className="apple-card p-6 text-center text-xs text-gray-500 font-medium">
          No verification history logs found yet. Complete a mission scan to populate audit logs.
        </div>
      ) : (
        <div className="space-y-3">
          {history.map(item => (
            <div
              key={item.verification_id}
              className={`apple-card p-4 border space-y-2 ${
                item.verified ? 'border-[#66BB6A]/40 bg-white' : 'border-[#E53935]/40 bg-red-50/30'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-gray-700">Mission Verification</span>
                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                    item.verified ? 'bg-[#2E7D32] text-white' : 'bg-[#E53935] text-white'
                  }`}
                >
                  {item.verified ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  <span>{item.verified ? 'Verified' : 'Not Verified'}</span>
                </span>
              </div>

              <div className="text-xs font-bold text-gray-800">
                Confidence: <span className="text-[#2E7D32]">{(item.confidence * 100).toFixed(0)}%</span>
              </div>

              <p className="text-xs text-gray-600 font-medium bg-gray-50 p-2.5 rounded-xl border border-black/5">
                {item.reason}
              </p>

              {item.missing_evidence.length > 0 && (
                <div className="text-[11px] text-red-600 font-semibold">
                  Missing: {item.missing_evidence.join(', ')}
                </div>
              )}

              <div className="flex justify-between items-center pt-2 text-[10px] text-gray-400 border-t border-gray-100">
                <span>ID: {item.verification_id}</span>
                {!item.verified && (
                  <button
                    onClick={onRetryMission}
                    className="text-xs font-bold text-[#1B5E20] flex items-center gap-1 hover:underline"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry Mission</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
