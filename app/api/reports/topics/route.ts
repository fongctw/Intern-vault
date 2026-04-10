import { NextResponse } from 'next/server';
import { getTopicsReport } from '@/lib/reports';

export async function GET() {
  const report = await getTopicsReport();
  return NextResponse.json(report);
}
