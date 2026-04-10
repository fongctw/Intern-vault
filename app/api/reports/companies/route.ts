import { NextResponse } from 'next/server';
import { getCompaniesReport } from '@/lib/reports';

export async function GET() {
  const report = await getCompaniesReport();
  return NextResponse.json(report);
}
