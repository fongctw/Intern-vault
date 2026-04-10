import { NextResponse } from 'next/server';
import { getStatusReport } from '@/lib/reports';

export async function GET() {
  const report = await getStatusReport();
  return NextResponse.json(report);
}
