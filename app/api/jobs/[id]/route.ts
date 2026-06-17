import { NextResponse } from 'next/server';
import { db } from '@/db';
import { jobs } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const job = await db
      .select()
      .from(jobs)
      .where(eq(jobs.id, Number(id)))
      .limit(1);

    if (job.length === 0) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(job[0]);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: 'Failed to fetch job' },
      { status: 500 }
    );
  }
}