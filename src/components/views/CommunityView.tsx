'use client';

import React, { useState, useRef } from 'react';
import { CommunityPost } from '@/lib/types';
import {
  Heart, Sparkles, MessageCircle, Share2, ShieldCheck, Plus, Sprout, Users, MapPin, CheckCircle2, Wind, X, Camera, Send, Image as ImageIcon, Check, Upload, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CommunityViewProps {
  posts: CommunityPost[];
}

export const CommunityView: React.FC<CommunityViewProps> = ({ posts: initialPosts }) => {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts);
  const [activeFilter, setActiveFilter] = useState<'for_you' | 'following' | 'friends' | 'nearby'>('for_you');

  // Sub-Page States
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<CommunityPost | null>(null);
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);

  // New Post Form State
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostMission, setNewPostMission] = useState('Plant 3 Trees');
  const [newPostImage, setNewPostImage] = useState('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop');
  
  // Camera & File State
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraPermissionError, setCameraPermissionError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Comments State for Post Detail Modal
  const [commentsMap, setCommentsMap] = useState<Record<string, Array<{ author: string; text: string; time: string }>>>({
    'post-1': [
      { author: 'Shubham Patil', text: 'Incredible initiative CodeBros! Keep planting! 🌳', time: '1h ago' },
      { author: 'Ananya Singh', text: 'Love the high impact CO2 reduction! 🍃', time: '30m ago' }
    ],
    'post-2': [
      { author: 'Arjun Verma', text: 'E-waste segregation is so crucial! Great job!', time: '2h ago' }
    ]
  });
  const [commentInput, setCommentInput] = useState('');

  // Handle Local File Upload from Computer
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setNewPostImage(event.target.result as string);
          setCameraPermissionError(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Real WebRTC Camera Stream with NotAllowedError Handling
  const startCamera = async () => {
    setCameraPermissionError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not supported on this browser');
      }

      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn('Camera permission error caught gracefully:', err);
      setIsCameraActive(false);
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError' || err.message?.includes('Permission denied')) {
        setCameraPermissionError('Camera permission blocked by browser. Please choose a photo from your computer below!');
      } else {
        setCameraPermissionError('Unable to open live camera stream. You can pick any photo file from your computer!');
      }

      // Automatically trigger computer file picker fallback!
      setTimeout(() => {
        fileInputRef.current?.click();
      }, 500);
    }
  };

  // Capture Live Camera Photo
  const captureCameraPhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setNewPostImage(dataUrl);

        // Stop camera tracks
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        setIsCameraActive(false);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    }
    setIsCameraActive(false);
  };

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, isLiked: !p.isLiked, likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1 }
          : p
      )
    );
  };

  const toggleCelebrate = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, isCelebrated: !p.isCelebrated, celebrateCount: p.isCelebrated ? p.celebrateCount - 1 : p.celebrateCount + 1 }
          : p
      )
    );
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;
    setCommentsMap(prev => ({
      ...prev,
      [postId]: [...(prev[postId] || []), { author: 'Shubham Patil (You)', text: commentInput.trim(), time: 'Just now' }]
    }));
    setPosts(prev => prev.map(p => (p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p)));
    setCommentInput('');
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostCaption.trim()) return;

    const createdPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorName: 'Shubham Patil',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop',
      authorCollege: 'COEP Tech Technological University',
      missionTitle: newPostMission,
      caption: newPostCaption,
      image: newPostImage,
      timestamp: 'Just now',
      likesCount: 1,
      celebrateCount: 1,
      commentsCount: 0,
      isLiked: true,
      carbonSaved: 12.4
    };

    setPosts([createdPost, ...posts]);
    setNewPostCaption('');
    setIsNewPostOpen(false);
  };

  return (
    <div className="pb-32 pt-4 px-4 max-w-md mx-auto space-y-5 text-[#01261F]">
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* 1. HEADER */}
      <div>
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full tracking-wider shadow-xs">
            ECO COMMUNITY FEED
          </span>
        </div>
        <h1 className="font-editorial text-3xl font-extrabold tracking-tight text-[#01261F]">
          Community 🌱
        </h1>
        <p className="text-xs text-gray-500 font-medium mt-0.5">Celebrate actions. Inspire change.</p>
      </div>

      {/* 2. FILTER PILLS BAR */}
      <div className="flex gap-2 overflow-x-auto pb-1 snap-x hide-scrollbar">
        {(
          [
            { id: 'for_you', label: 'For You', icon: <Sprout className="w-3.5 h-3.5" /> },
            { id: 'following', label: 'Following', icon: <Users className="w-3.5 h-3.5" /> },
            { id: 'friends', label: 'Friends', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'nearby', label: 'Nearby', icon: <MapPin className="w-3.5 h-3.5" /> }
          ] as const
        ).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`snap-start shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
              activeFilter === tab.id
                ? 'bg-[#01261F] text-[#C1FF72] shadow-xs'
                : 'stitch-card text-gray-600 hover:text-gray-900 border border-gray-100'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 3. SHARE YOUR IMPACT POST INPUT CARD (Clickable to open New Post Sub-Page) */}
      <div
        onClick={() => setIsNewPostOpen(true)}
        className="stitch-card p-4 flex items-center gap-3 border border-[#01261F]/10 shadow-sm bg-white cursor-pointer hover:border-[#01261F]"
      >
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop"
          alt="Current User"
          className="w-11 h-11 rounded-full object-cover shadow-xs border border-gray-100"
        />
        <div className="flex-1">
          <h3 className="font-editorial text-sm font-bold text-[#01261F]">Share your impact</h3>
          <p className="text-xs text-gray-500 font-medium">Post a mission, inspire others.</p>
        </div>
        <button className="px-3.5 py-2 stitch-btn-lime text-xs font-black flex items-center gap-1 shadow-xs">
          <Plus className="w-4 h-4 text-[#01261F]" />
          <span>New Post</span>
        </button>
      </div>

      {/* 4. FEED POST ARTICLES */}
      <div className="space-y-4">
        {posts.map(post => (
          <article
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="stitch-card p-4 space-y-3 bg-white border border-gray-100 shadow-md cursor-pointer hover:border-[#01261F] transition-all"
          >
            {/* Author Header */}
            <div
              onClick={e => {
                e.stopPropagation();
                setSelectedAuthor(post);
              }}
              className="flex items-center justify-between hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center gap-3">
                <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full object-cover shadow-sm" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black text-[#01261F]">{post.authorName}</h4>
                    <span className="bg-[#C1FF72] text-[#01261F] px-2 py-0.5 rounded-full text-[9px] font-black flex items-center gap-1">
                      <Sprout className="w-2.5 h-2.5" /> Level 14
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium">{post.authorCollege} • {post.timestamp}</p>
                </div>
              </div>

              <span className="text-[10px] font-black text-[#01261F] bg-[#C1FF72]/40 px-2.5 py-1 rounded-full flex items-center gap-1 border border-[#01261F]/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#01261F]" />
                <span>Verified</span>
              </span>
            </div>

            {/* Mission Image with Floating CO2 Badge */}
            <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-gray-100">
              <img src={post.image} alt={post.caption} className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 stitch-glass px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-white/20 shadow-md">
                <Wind className="w-4 h-4 text-[#01261F]" />
                <span className="text-xs font-black text-[#01261F]">{post.carbonSaved}kg CO₂ Saved</span>
              </div>
            </div>

            {/* Mission Title Tag */}
            <div className="font-editorial text-sm font-extrabold text-[#01261F]">
              🌱 {post.missionTitle}
            </div>

            {/* Caption */}
            <p className="text-xs text-gray-700 font-medium leading-relaxed">{post.caption}</p>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs font-bold text-gray-600">
              <div className="flex items-center gap-4">
                <button
                  onClick={e => toggleLike(post.id, e)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    post.isLiked ? 'text-[#E53935]' : 'hover:text-[#E53935]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                  <span>{post.likesCount}</span>
                </button>

                <button
                  onClick={e => toggleCelebrate(post.id, e)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    post.isCelebrated ? 'text-[#FFD54F]' : 'hover:text-[#FFD54F]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#FFD54F]" />
                  <span>{post.celebrateCount} Celebrate</span>
                </button>

                <button className="flex items-center gap-1.5 hover:text-gray-900">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.commentsCount}</span>
                </button>
              </div>

              <button className="text-gray-400 hover:text-gray-800">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* 5. SUB-PAGE 1: NEW POST MODAL (With Graceful NotAllowedError Handling & Computer File Fallback) */}
      <AnimatePresence>
        {isNewPostOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="stitch-card p-6 max-w-sm w-full space-y-4 relative border-2 border-[#C1FF72] bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => {
                  stopCamera();
                  setIsNewPostOpen(false);
                }}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center">
                <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full">
                  CREATE COMMUNITY POST
                </span>
                <h2 className="font-editorial text-2xl font-black text-[#01261F] mt-1">Share Your Impact</h2>
              </div>

              {/* CAMERA PERMISSION ERROR BANNER */}
              {cameraPermissionError && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-xs font-semibold text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-[#01261F]">Camera Permission Blocked</p>
                    <p className="text-[11px] text-gray-600 mt-0.5">{cameraPermissionError}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleCreatePost} className="space-y-3">
                {/* Select Mission */}
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    Select Completed Mission
                  </label>
                  <select
                    value={newPostMission}
                    onChange={e => setNewPostMission(e.target.value)}
                    className="w-full p-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-bold text-[#01261F]"
                  >
                    <option value="Plant 3 Trees">🌳 Plant 3 Trees (+12.4kg CO₂)</option>
                    <option value="Segregate E-Waste">🔋 Segregate E-Waste (+4.5kg CO₂)</option>
                    <option value="Zero Plastic Walk">🥤 Zero Plastic Walk (+2.1kg CO₂)</option>
                    <option value="River Clean-up">🌊 River Clean-up (+35.0kg CO₂)</option>
                  </select>
                </div>

                {/* Caption Input */}
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    Caption & Hashtags
                  </label>
                  <textarea
                    rows={3}
                    value={newPostCaption}
                    onChange={e => setNewPostCaption(e.target.value)}
                    placeholder="Describe your eco action... #Beej #GreenImpact"
                    className="w-full p-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-medium text-gray-800 resize-none"
                  />
                </div>

                {/* Photo Input Controls: Computer File vs Camera */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                    Attach Photo
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    {/* Button 1: Upload from Computer */}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="p-3 rounded-2xl bg-[#01261F] text-[#C1FF72] hover:bg-[#1A3C34] border border-[#01261F] flex flex-col items-center justify-center text-xs font-black gap-1 shadow-sm"
                    >
                      <Upload className="w-4 h-4 text-[#C1FF72]" />
                      <span>Choose File</span>
                    </button>

                    {/* Button 2: Take Camera Photo */}
                    <button
                      type="button"
                      onClick={startCamera}
                      className="p-3 rounded-2xl bg-[#C1FF72]/30 hover:bg-[#C1FF72]/50 border border-[#01261F]/10 flex flex-col items-center justify-center text-xs font-bold text-[#01261F] gap-1"
                    >
                      <Camera className="w-4 h-4 text-[#01261F]" />
                      <span>Take Photo</span>
                    </button>
                  </div>
                </div>

                {/* Camera Viewfinder Stream */}
                {isCameraActive ? (
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden border-2 border-[#C1FF72] bg-black">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={captureCameraPhoto}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#C1FF72] text-[#01261F] px-4 py-1.5 rounded-full text-xs font-black shadow-lg border border-[#01261F]/20 flex items-center gap-1"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Snap Photo</span>
                    </button>
                  </div>
                ) : (
                  /* Attached Photo Preview */
                  <div className="w-full h-36 rounded-2xl overflow-hidden border border-gray-200 relative">
                    <img src={newPostImage} alt="Post Preview" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white p-1.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                      <Check className="w-3 h-3 text-[#C1FF72]" /> Attached
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 stitch-btn-primary font-black text-xs shadow-md flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4 text-[#C1FF72]" />
                  <span>Publish Community Post</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. SUB-PAGE 2: POST DETAIL & COMMENTS MODAL */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="stitch-card p-5 max-w-sm w-full max-h-[85vh] overflow-y-auto space-y-4 relative border-2 border-[#C1FF72] bg-white shadow-2xl"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-[#01261F] z-10"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Author Row */}
              <div className="flex items-center gap-3">
                <img src={selectedPost.authorAvatar} alt={selectedPost.authorName} className="w-11 h-11 rounded-full object-cover shadow-sm" />
                <div>
                  <h3 className="font-editorial text-sm font-black text-[#01261F]">{selectedPost.authorName}</h3>
                  <p className="text-[10px] text-gray-500 font-medium">{selectedPost.authorCollege} • {selectedPost.timestamp}</p>
                </div>
              </div>

              {/* High-Res Hero Image */}
              <div className="w-full h-52 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative">
                <img src={selectedPost.image} alt={selectedPost.caption} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-[#C1FF72] text-[#01261F] px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1 shadow-md">
                  <CheckCircle2 className="w-3.5 h-3.5" /> AI Verified Proof
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="font-editorial text-base font-extrabold text-[#01261F]">🌱 {selectedPost.missionTitle}</h4>
                <p className="text-xs text-gray-700 font-medium">{selectedPost.caption}</p>
              </div>

              {/* Comments Section */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Comments ({commentsMap[selectedPost.id]?.length || 0})
                </h5>

                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {(commentsMap[selectedPost.id] || []).map((c, i) => (
                    <div key={i} className="p-2.5 bg-gray-50 rounded-xl text-xs space-y-0.5">
                      <div className="flex justify-between items-center font-bold text-[#01261F]">
                        <span>{c.author}</span>
                        <span className="text-[9px] text-gray-400 font-medium">{c.time}</span>
                      </div>
                      <p className="text-gray-600 text-[11px] font-medium">{c.text}</p>
                    </div>
                  ))}
                </div>

                {/* Comment Input */}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={commentInput}
                    onChange={e => setCommentInput(e.target.value)}
                    placeholder="Write an encouraging comment..."
                    className="flex-1 p-2.5 rounded-full bg-gray-100 text-xs font-medium text-gray-800 border-0 focus:ring-1 focus:ring-[#01261F]"
                  />
                  <button
                    onClick={() => handleAddComment(selectedPost.id)}
                    className="p-2.5 rounded-full bg-[#01261F] text-[#C1FF72] hover:scale-105 transition-transform"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. SUB-PAGE 3: AUTHOR PROFILE MODAL */}
      <AnimatePresence>
        {selectedAuthor && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="stitch-card p-6 max-w-sm w-full space-y-4 relative border-2 border-[#C1FF72] bg-white text-center shadow-2xl"
            >
              <button
                onClick={() => setSelectedAuthor(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-20 h-20 rounded-full border-4 border-[#C1FF72] overflow-hidden mx-auto shadow-xl">
                <img src={selectedAuthor.authorAvatar} alt={selectedAuthor.authorName} className="w-full h-full object-cover" />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full">
                  ECO ECOSYSTEM GUARDIAN
                </span>
                <h2 className="font-editorial text-2xl font-black text-[#01261F] mt-1">{selectedAuthor.authorName}</h2>
                <p className="text-xs font-bold text-gray-500">{selectedAuthor.authorCollege}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center text-xs font-black pt-2 border-t border-gray-100">
                <div className="p-3 bg-gray-50 rounded-2xl">
                  <span className="text-gray-400 block text-[9px] uppercase">TREES PLANTED</span>
                  <span className="text-xl text-[#01261F]">28 Trees</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-2xl">
                  <span className="text-gray-400 block text-[9px] uppercase">CO₂ SAVED</span>
                  <span className="text-xl text-[#0288D1]">48.2 kg</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedAuthor(null)}
                className="w-full py-3 stitch-btn-primary font-black text-xs shadow-md"
              >
                Close Author Profile
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
