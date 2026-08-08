'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav, TabType } from '@/components/layout/BottomNav';
import { SplashView } from '@/components/views/SplashView';
import { OnboardingView } from '@/components/views/OnboardingView';
import { SignInView } from '@/components/views/SignInView';
import { CreateProfileView } from '@/components/views/CreateProfileView';
import { HomeView } from '@/components/views/HomeView';
import { ForestView } from '@/components/views/ForestView';
import { MissionDetailView } from '@/components/views/MissionDetailView';
import { ScanVerifyView } from '@/components/views/ScanVerifyView';
import { LeaderboardView } from '@/components/views/LeaderboardView';
import { CommunityView } from '@/components/views/CommunityView';
import { ChallengesView } from '@/components/views/ChallengesView';
import { RewardsView } from '@/components/views/RewardsView';
import { ProfileView } from '@/components/views/ProfileView';
import { SettingsView } from '@/components/views/SettingsView';
import { ShareCardView } from '@/components/views/ShareCardView';
import { VerificationHistoryView } from '@/components/views/VerificationHistoryView';
import { NotificationCenter } from '@/components/views/NotificationCenter';
import { AchievementPopup } from '@/components/views/AchievementPopup';

import {
  currentUserMock,
  initialMissions,
  userTreesMock,
  globalLeaderboardMock,
  communityPostsMock,
  challengesMock,
  achievementsMock,
  notificationsMock
} from '@/lib/mockData';
import { UserProfile, Mission } from '@/lib/types';

export default function App() {
  // Navigation Flow State
  const [screen, setScreen] = useState<
    'splash' | 'onboarding' | 'signin' | 'create_profile' | 'app' | 'mission_detail' | 'scan' | 'settings' | 'share' | 'verification_history'
  >('splash');

  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [user, setUser] = useState<UserProfile>(currentUserMock);
  const [selectedMission, setSelectedMission] = useState<Mission>(initialMissions[0]);

  // Modals / Drawers
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAchievementOpen, setIsAchievementOpen] = useState(false);

  // Verification reward callback
  const handleVerificationComplete = (rewardXP: number, rewardCarbon: number) => {
    setUser(prev => ({
      ...prev,
      xp: prev.xp + rewardXP,
      carbonSaved: Number((prev.carbonSaved + rewardCarbon).toFixed(1)),
      treesPlanted: prev.treesPlanted + 1,
      greenScore: prev.greenScore + 120
    }));

    setScreen('app');
    setActiveTab('forest');
    setIsAchievementOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#F8F9F5]">
      {/* 1. Splash Screen */}
      {screen === 'splash' && (
        <SplashView onContinue={() => setScreen('onboarding')} />
      )}

      {/* 2. Onboarding Keynote */}
      {screen === 'onboarding' && (
        <OnboardingView onComplete={() => setScreen('signin')} />
      )}

      {/* 3. Sign In */}
      {screen === 'signin' && (
        <SignInView onSuccess={() => setScreen('create_profile')} />
      )}

      {/* 4. Create Profile */}
      {screen === 'create_profile' && (
        <CreateProfileView
          initialUser={user}
          onSave={updated => {
            setUser(prev => ({ ...prev, ...updated }));
            setScreen('app');
          }}
        />
      )}

      {/* Main App Navigation Shell */}
      {screen === 'app' && (
        <div className="min-h-screen bg-[#F8F9F5] text-[#1A1C19]">
          <Navbar
            user={user}
            unreadCount={notificationsMock.filter(n => !n.isRead).length}
            onOpenNotifications={() => setIsNotificationOpen(true)}
            onOpenProfile={() => setActiveTab('rewards')}
          />

          {/* Tab Views */}
          {activeTab === 'home' && (
            <HomeView
              user={user}
              todaysMission={initialMissions[0]}
              onOpenMission={m => {
                setSelectedMission(m);
                setScreen('mission_detail');
              }}
              onNavigate={t => {
                if (t === 'impact') setActiveTab('home');
                else setActiveTab(t);
              }}
              onOpenShareCard={() => setScreen('share')}
            />
          )}

          {activeTab === 'forest' && (
            <ForestView
              trees={userTreesMock}
              onOpenShareCard={() => setScreen('share')}
              onStartMission={() => {
                setSelectedMission(initialMissions[0]);
                setScreen('mission_detail');
              }}
            />
          )}

          {activeTab === 'scan' && (
            <ScanVerifyView
              mission={selectedMission}
              onBack={() => setScreen('app')}
              onVerificationComplete={handleVerificationComplete}
            />
          )}

          {activeTab === 'community' && (
            <div className="space-y-6">
              <CommunityView posts={communityPostsMock} />
              <ChallengesView challenges={challengesMock} />
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="space-y-6">
              <LeaderboardView
                entries={globalLeaderboardMock}
                onOpenShareCard={() => setScreen('share')}
              />
              <RewardsView achievements={achievementsMock} />
              <ProfileView
                user={user}
                onOpenSettings={() => setScreen('settings')}
                onOpenShareCard={() => setScreen('share')}
              />
            </div>
          )}

          <BottomNav
            activeTab={activeTab}
            onTabChange={t => {
              if (t === 'scan') {
                setSelectedMission(initialMissions[0]);
                setScreen('scan');
              } else {
                setActiveTab(t);
              }
            }}
          />
        </div>
      )}

      {/* 7. Mission Detail View */}
      {screen === 'mission_detail' && (
        <MissionDetailView
          mission={selectedMission}
          onBack={() => setScreen('app')}
          onStartVerify={() => setScreen('scan')}
        />
      )}

      {/* 8. Scan & AI Verification View */}
      {screen === 'scan' && (
        <ScanVerifyView
          mission={selectedMission}
          onBack={() => setScreen('app')}
          onVerificationComplete={handleVerificationComplete}
        />
      )}

      {/* 14. Settings View */}
      {screen === 'settings' && (
        <SettingsView
          onBack={() => setScreen('app')}
          onOpenHistory={() => setScreen('verification_history')}
        />
      )}

      {/* 15. Verification History View */}
      {screen === 'verification_history' && (
        <VerificationHistoryView
          onBack={() => setScreen('settings')}
          onRetryMission={() => {
            setSelectedMission(initialMissions[0]);
            setScreen('scan');
          }}
        />
      )}

      {/* 16. Spotify Wrapped Share Card View */}
      {screen === 'share' && (
        <ShareCardView user={user} onBack={() => setScreen('app')} />
      )}

      {/* 17. Notification Center Drawer */}
      <NotificationCenter
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notificationsMock}
      />

      {/* 18. Achievement Unlock Modal */}
      <AchievementPopup
        isOpen={isAchievementOpen}
        onClose={() => setIsAchievementOpen(false)}
      />
    </main>
  );
}
