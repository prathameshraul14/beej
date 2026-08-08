import { NextResponse } from 'next/server';
import { analyzeMissionEvidence } from '@/lib/aiVisionEngine';
import { initialMissions } from '@/lib/mockData';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { missionId, image, gpsCoords, testPresetType } = body;

    const targetMission = initialMissions.find(m => m.id === missionId) || initialMissions[0];

    // Run backend AI vision analysis pipeline
    const verificationResult = await analyzeMissionEvidence(
      targetMission.id,
      image || '',
      gpsCoords,
      testPresetType
    );

    // Strict Backend Validation Rules (Threshold >= 0.85, No Face Only, Must Match Mission)
    const isValidMatch =
      verificationResult.verified &&
      verificationResult.confidence >= 0.85 &&
      !verificationResult.face_only &&
      verificationResult.mission_match &&
      !verificationResult.duplicate_suspected;

    if (isValidMatch) {
      // ONLY NOW award XP, streak, and seeds on backend
      return NextResponse.json({
        success: true,
        verified: true,
        data: verificationResult,
        rewards: {
          xp: targetMission.xpReward,
          greenScore: targetMission.greenScoreReward,
          seeds: targetMission.seedReward,
          carbonSavedKg: targetMission.carbonImpact
        }
      });
    } else {
      // REJECT: Do NOT complete mission, do NOT award XP/rewards
      return NextResponse.json({
        success: true,
        verified: false,
        data: verificationResult,
        rewards: null
      });
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        verified: false,
        error: {
          code: 'VERIFICATION_SERVICE_ERROR',
          message: 'AI verification service processing error. Upload valid image proof.'
        }
      },
      { status: 400 }
    );
  }
}
