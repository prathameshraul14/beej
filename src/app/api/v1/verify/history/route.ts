import { NextResponse } from 'next/server';
import { verificationLogsAuditStore } from '@/lib/aiVisionEngine';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      history: verificationLogsAuditStore,
      totalSubmissions: verificationLogsAuditStore.length,
      verifiedCount: verificationLogsAuditStore.filter(log => log.verified).length,
      rejectedCount: verificationLogsAuditStore.filter(log => !log.verified).length
    }
  });
}
