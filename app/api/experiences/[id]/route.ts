import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { deleteInterview, getInterviewById, updateInterview } from '@/lib/interviews';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const interview = await getInterviewById(id);

  if (!interview) {
    return NextResponse.json({ message: 'Internship experience not found' }, { status: 404 });
  }

  return NextResponse.json(interview);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const payload = await request.json();
    const { id } = await params;
    const updated = await updateInterview(id, payload);

    if (!updated) {
      return NextResponse.json({ message: 'Internship experience not found' }, { status: 404 });
    }

    return NextResponse.json(updated);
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

    return NextResponse.json({ message: 'Failed to update internship experience' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await deleteInterview(id);

  if (!deleted) {
    return NextResponse.json({ message: 'Internship experience not found' }, { status: 404 });
  }

  return NextResponse.json({ message: 'Internship experience deleted' });
}
