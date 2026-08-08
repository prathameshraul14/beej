import { NextResponse } from 'next/server';
import { initialMissions } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      missions: initialMissions,
      recommended: initialMissions[0]
    }
  });
}
