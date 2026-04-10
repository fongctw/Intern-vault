import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { createInterview, listInterviews } from '@/lib/interviews';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const interviews = await listInterviews({
    q: searchParams.get('q') || '',
    company: searchParams.get('company') || '',
    roleCategory: searchParams.get('roleCategory') || '',
    workMode: searchParams.get('workMode') || searchParams.get('interviewMode') || '',
    year: searchParams.get('year') || '',
    difficulty: searchParams.get('difficulty') || '',
    sort: searchParams.get('sort') || 'latest',
  });

  return NextResponse.json(interviews);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const created = await createInterview(payload);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          issues: error.flatten(),
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: 'Failed to create internship experience' }, { status: 500 });
  }
}
