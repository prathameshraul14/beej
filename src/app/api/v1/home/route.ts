import { NextResponse } from 'next/server';
import { currentUserMock, initialMissions, userTreesMock, notificationsMock } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      user: currentUserMock,
      greeting: "Good Morning",
      earthState: {
        globalGreenScore: 14500,
        stage: "Stage 4 — Flourishing Earth",
        biodiversityLevel: 88,
        activeBirds: true,
      },
      todaysMission: initialMissions[0],
      stats: {
        treesPlanted: currentUserMock.treesPlanted,
        carbonSaved: currentUserMock.carbonSaved,
        currentStreak: currentUserMock.currentStreak,
        xp: currentUserMock.xp,
        greenScore: currentUserMock.greenScore
      },
      trees: userTreesMock,
      unreadNotifications: notificationsMock.filter(n => !n.isRead).length
    }
  });
}
