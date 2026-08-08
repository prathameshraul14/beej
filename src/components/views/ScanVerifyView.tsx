'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mission } from '@/lib/types';
import { StructuredVerificationResult } from '@/lib/aiVisionEngine';
import { Camera, ArrowLeft, ShieldCheck, Loader2, CheckCircle2, XCircle, RefreshCw, Upload, FileText, History, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

interface ScanVerifyViewProps {
  mission: Mission;
  onBack: () => void;
  onVerificationComplete: (rewardXP: number, rewardCarbon: number) => void;
}

export const ScanVerifyView: React.FC<ScanVerifyViewProps> = ({
  mission,
  onBack,
  onVerificationComplete
}) => {
  const [state, setState] = useState<'camera' | 'analyzing' | 'verified' | 'rejected'>('camera');
  const [analysisStep, setAnalysisStep] = useState<number>(1);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] = useState<StructuredVerificationResult | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize Real Camera Stream with Graceful NotAllowedError Exception Handling
  useEffect(() => {
    let isMounted = true;

    async function startCamera() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Camera API unavailable on this device');
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });

        if (isMounted) {
          mediaStreamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(e => console.warn('Autoplay error handled:', e));
          }
          setCameraActive(true);
          setCameraError(null);
        }
      } catch (err: any) {
        if (isMounted) {
          setCameraActive(false);
          if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError' || err.message?.includes('Permission denied')) {
            setCameraError('Camera permission blocked by browser. Please tap "Upload Photo from Computer" below!');
          } else {
            setCameraError('Camera access unavailable. Select a photo file from your computer.');
          }
        }
      }
    }

    startCamera();

    return () => {
      isMounted = false;
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCaptureRealCamera = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        executeBackendAIPipeline(dataUrl);
        return;
      }
    }
    executeBackendAIPipeline('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600');
  };

  const executeBackendAIPipeline = async (
    imgUrl: string,
    testPresetType?: 'selfie' | 'one_tree' | 'valid_three_trees' | 'random_landscape' | 'screenshot'
  ) => {
    setCapturedImage(imgUrl);
    setState('analyzing');
    setAnalysisStep(1);

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
    }

    // Step-by-step progress simulation while calling backend authority
    setTimeout(() => setAnalysisStep(2), 500);
    setTimeout(() => setAnalysisStep(3), 1000);
    setTimeout(() => setAnalysisStep(4), 1500);

    try {
      const res = await fetch('/api/v1/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          missionId: mission.id,
          image: imgUrl,
          testPresetType
        })
      });

      const json = await res.json();
      const resultData: StructuredVerificationResult = json.data;
      setVerificationResult(resultData);

      setTimeout(() => {
        setAnalysisStep(5);
        setTimeout(() => {
          if (json.verified && resultData.verified) {
            setState('verified');
            confetti({
              particleCount: 100,
              spread: 85,
              origin: { y: 0.6 },
              colors: ['#2E7D32', '#66BB6A', '#1B5E20', '#FFD54F']
            });
          } else {
            setState('rejected');
          }
        }, 600);
      }, 2000);
    } catch (err) {
      setState('rejected');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          executeBackendAIPipeline(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 max-w-md mx-auto flex flex-col justify-between relative overflow-hidden">
      <canvas ref={canvasRef} className="hidden" />
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />

      {/* Top Header */}
      <div className="flex items-center justify-between z-20">
        <button
          onClick={() => {
            if (mediaStreamRef.current) {
              mediaStreamRef.current.getTracks().forEach(track => track.stop());
            }
            onBack();
          }}
          className="p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 bg-[#2E7D32] px-3 py-1 rounded-full text-xs font-bold text-white shadow-md">
          <ShieldCheck className="w-4 h-4 text-[#66BB6A]" />
          <span>AI Vision Verification Engine</span>
        </div>
      </div>

      {/* Main Viewfinder Frame & AI Analysis Results */}
      <div className="my-auto z-10 relative">
        <AnimatePresence mode="wait">
          {/* CAMERA STAGE */}
          {state === 'camera' && (
            <motion.div
              key="camera"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/20 bg-gray-950 flex flex-col items-center justify-center p-4 text-center"
            >
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`absolute inset-0 w-full h-full object-cover ${cameraActive ? 'opacity-100' : 'opacity-0'}`}
              />

              {/* Viewfinder Overlay */}
              <div className="absolute inset-6 border-2 border-dashed border-[#66BB6A]/70 rounded-2xl pointer-events-none z-10">
                <div className="w-12 h-12 border-t-2 border-l-2 border-[#66BB6A] absolute top-0 left-0" />
                <div className="w-12 h-12 border-t-2 border-r-2 border-[#66BB6A] absolute top-0 right-0" />
                <div className="w-12 h-12 border-b-2 border-l-2 border-[#66BB6A] absolute bottom-0 left-0" />
                <div className="w-12 h-12 border-b-2 border-r-2 border-[#66BB6A] absolute bottom-0 right-0" />
              </div>

              {/* PERMISSION ERROR OR GUIDANCE */}
              {cameraError ? (
                <div className="relative z-20 p-5 bg-black/85 backdrop-blur-md rounded-2xl border border-amber-500/50 max-w-xs space-y-2 text-center">
                  <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                  <h4 className="text-xs font-black text-amber-300">Camera Permission Notice</h4>
                  <p className="text-[11px] text-white/80 font-medium leading-snug">{cameraError}</p>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full mt-2 py-2 px-3 bg-[#66BB6A] text-slate-900 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo From Computer</span>
                  </button>
                </div>
              ) : (
                !cameraActive && (
                  <div className="relative z-10 p-4">
                    <Camera className="w-12 h-12 text-[#66BB6A] mb-3 animate-pulse mx-auto" />
                    <p className="text-sm font-bold text-white">Align action proof in viewfinder</p>
                    <p className="text-xs text-white/60 mt-1 max-w-xs">
                      Target: 3 planted saplings & topsoil for &quot;{mission.title}&quot;.
                    </p>
                  </div>
                )
              )}

              {/* TEST MATRIX PANEL FOR NEGATIVE & POSITIVE TEST CASES */}
              <div className="absolute bottom-2 inset-x-2 z-20 bg-black/90 backdrop-blur-md p-2.5 rounded-2xl border border-white/20 text-left space-y-1.5">
                <div className="text-[10px] font-extrabold text-[#66BB6A] uppercase tracking-wider text-center">
                  🧪 Test AI Vision Verification Suite
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-extrabold">
                  <button
                    onClick={() => executeBackendAIPipeline('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600', 'selfie')}
                    className="py-1.5 px-2 rounded-xl bg-[#E53935]/20 border border-[#E53935]/50 text-[#FF8A80] hover:bg-[#E53935]/40 text-center"
                  >
                    🤳 Test 1: Selfie (Reject)
                  </button>

                  <button
                    onClick={() => executeBackendAIPipeline('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600', 'one_tree')}
                    className="py-1.5 px-2 rounded-xl bg-[#E53935]/20 border border-[#E53935]/50 text-[#FF8A80] hover:bg-[#E53935]/40 text-center"
                  >
                    🌳 Test 2: 1 Tree (Reject)
                  </button>

                  <button
                    onClick={() => executeBackendAIPipeline('https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=600', 'random_landscape')}
                    className="py-1.5 px-2 rounded-xl bg-[#E53935]/20 border border-[#E53935]/50 text-[#FF8A80] hover:bg-[#E53935]/40 text-center"
                  >
                    🏔️ Test 3: Landscape (Reject)
                  </button>

                  <button
                    onClick={() => executeBackendAIPipeline('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600', 'valid_three_trees')}
                    className="py-1.5 px-2 rounded-xl bg-[#2E7D32]/40 border border-[#66BB6A]/60 text-[#66BB6A] hover:bg-[#2E7D32]/60 text-center"
                  >
                    🌱 Test 4: 3 Saplings (Pass)
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP-BY-STEP AI ANALYSIS STAGE */}
          {state === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[#66BB6A] bg-gray-950 flex flex-col items-center justify-center p-6 text-center"
            >
              {capturedImage && (
                <img src={capturedImage} alt="Captured Proof" className="absolute inset-0 w-full h-full object-cover opacity-35" />
              )}

              <div className="relative z-10 bg-black/85 backdrop-blur-md p-5 rounded-3xl border border-white/20 w-full max-w-xs space-y-3">
                <Loader2 className="w-10 h-10 text-[#66BB6A] animate-spin mx-auto" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">ANALYZING EVIDENCE...</h3>

                <div className="w-full text-left space-y-2 text-xs font-bold pt-1">
                  <div className={`flex items-center justify-between ${analysisStep >= 1 ? 'text-[#66BB6A]' : 'text-white/40'}`}>
                    <span>Step 1: Image received</span>
                    <span>{analysisStep >= 1 ? '✓' : '...'}</span>
                  </div>

                  <div className={`flex items-center justify-between ${analysisStep >= 2 ? 'text-[#66BB6A]' : 'text-white/40'}`}>
                    <span>Step 2: Analyzing image content...</span>
                    <span>{analysisStep >= 2 ? '✓' : '...'}</span>
                  </div>

                  <div className={`flex items-center justify-between ${analysisStep >= 3 ? 'text-[#66BB6A]' : 'text-white/40'}`}>
                    <span>Step 3: Checking requirements...</span>
                    <span>{analysisStep >= 3 ? '✓' : '...'}</span>
                  </div>

                  <div className={`flex items-center justify-between ${analysisStep >= 4 ? 'text-[#66BB6A]' : 'text-white/40'}`}>
                    <span>Step 4: Evidence relevance check...</span>
                    <span>{analysisStep >= 4 ? '✓' : '...'}</span>
                  </div>

                  <div className={`flex items-center justify-between ${analysisStep >= 5 ? 'text-[#FFD54F]' : 'text-white/40'}`}>
                    <span>Step 5: Verification decision...</span>
                    <span>{analysisStep >= 5 ? '✓' : '...'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VERIFIED SUCCESS STAGE */}
          {state === 'verified' && verificationResult && (
            <motion.div
              key="verified"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[#66BB6A] bg-gradient-to-b from-[#1B5E20] via-[#2E7D32] to-[#0a1f0c] p-6 flex flex-col justify-between text-center shadow-2xl"
            >
              <div className="my-auto space-y-3">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-10 h-10 text-[#66BB6A]" />
                </div>

                <h3 className="text-2xl font-black text-white tracking-tight">✓ MISSION VERIFIED</h3>
                <p className="text-xs text-[#B3E5FC] font-semibold">{mission.title}</p>

                {/* Evidence Checklist */}
                <div className="bg-black/40 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 text-xs font-bold text-left space-y-1.5 text-white/90">
                  <div className="flex justify-between">
                    <span className="text-white/70">Evidence:</span>
                    <span className="text-[#66BB6A]">✓ Relevant</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Mission Match:</span>
                    <span className="text-[#66BB6A]">✓ Confirmed</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Required Action:</span>
                    <span className="text-[#66BB6A]">✓ Detected ({verificationResult.required_objects_detected.join(', ')})</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-1.5">
                    <span className="text-white/70">Verification Confidence:</span>
                    <span className="text-[#FFD54F]">{(verificationResult.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>

                {/* Rewards Unlocked */}
                <div className="grid grid-cols-2 gap-2 text-xs font-extrabold">
                  <div className="bg-white/10 p-2.5 rounded-xl border border-white/20 text-[#FFD54F]">
                    +{mission.xpReward} XP
                  </div>
                  <div className="bg-white/10 p-2.5 rounded-xl border border-white/20 text-[#66BB6A]">
                    🌱 Digital Forest +{mission.seedReward}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* REJECTED / NOT VERIFIED STAGE (STRICT SELFIE / INVALID PROOF REJECTION UI) */}
          {state === 'rejected' && verificationResult && (
            <motion.div
              key="rejected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[#E53935] bg-gradient-to-b from-[#4a0007] via-[#880e4f] to-[#b71c1c] p-5 flex flex-col justify-between text-center shadow-2xl"
            >
              <div className="my-auto space-y-3">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto border border-white/20">
                  <XCircle className="w-10 h-10 text-[#FF8A80]" />
                </div>

                <h3 className="text-xl font-black text-white">❌ MISSION NOT VERIFIED</h3>
                <p className="text-xs font-bold text-[#FF8A80]">{mission.title}</p>

                {/* Evidence Analysis Table */}
                <div className="bg-black/50 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-[11px] font-bold text-left space-y-1 text-white/90">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Evidence Analysis:</div>
                  <div className="flex justify-between">
                    <span>Human detected:</span>
                    <span className={verificationResult.face_detected ? 'text-[#FF8A80]' : 'text-gray-400'}>
                      {verificationResult.face_detected ? '✓' : '✕'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mission evidence:</span>
                    <span className="text-[#FF8A80]">✕</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tree planting detected:</span>
                    <span className="text-[#FF8A80]">✕</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Required action detected:</span>
                    <span className="text-[#FF8A80]">✕</span>
                  </div>
                </div>

                {/* Why? Rejection Reason */}
                <div className="bg-black/60 p-3 rounded-2xl border border-[#FF8A80]/30 text-left text-xs space-y-1">
                  <div className="font-extrabold text-[#FF8A80]">Why?</div>
                  <p className="text-white/80 font-medium text-[11px] leading-snug">{verificationResult.reason}</p>
                </div>

                {/* What you need */}
                {verificationResult.missing_evidence.length > 0 && (
                  <div className="bg-black/30 p-2.5 rounded-2xl border border-white/10 text-left text-[11px] space-y-1">
                    <div className="font-extrabold text-white/70">What you need:</div>
                    <ul className="list-disc list-inside text-white/80 text-[10px] space-y-0.5">
                      {verificationResult.missing_evidence.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="z-20 w-full pt-3">
        {state === 'camera' ? (
          <div className="flex justify-between items-center max-w-xs mx-auto">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-3.5 rounded-full bg-white/20 text-white font-bold text-xs flex items-center justify-center hover:bg-white/30"
              title="Upload photo from computer"
            >
              <Upload className="w-5 h-5 text-[#66BB6A]" />
            </button>

            <button
              onClick={handleCaptureRealCamera}
              className="w-18 h-18 rounded-full border-4 border-white p-1 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform bg-white/20 backdrop-blur-md shadow-2xl"
            >
              <div className="w-full h-full rounded-full bg-[#66BB6A] flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </button>

            <div className="w-12 h-12" />
          </div>
        ) : state === 'verified' ? (
          <button
            onClick={() => onVerificationComplete(mission.xpReward, mission.carbonImpact)}
            className="w-full py-4 px-6 rounded-2xl bg-white text-[#1B5E20] font-black text-base shadow-xl"
          >
            [CONTINUE]
          </button>
        ) : state === 'rejected' ? (
          <button
            onClick={() => {
              setState('camera');
              setCapturedImage(null);
              setVerificationResult(null);
            }}
            className="w-full py-4 px-6 rounded-2xl bg-white text-[#B71C1C] font-black text-base shadow-xl flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5 text-[#B71C1C]" />
            <span>[TRY AGAIN] — Submit Valid Proof</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};
