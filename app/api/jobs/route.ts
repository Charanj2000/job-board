import { NextResponse } from 'next/server';
import { db } from '@/db';
import { jobs } from '@/db/schema';
import { jobSchema } from '@/lib/validations';
import { eq, ilike, and, desc, SQL } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const q = searchParams.get('q')?.trim() || '';
    const type = searchParams.get('type')?.trim() || '';

    const conditions: SQL[] = [];

    if (q) {
      conditions.push(ilike(jobs.title, `%${q}%`));
    }

    if (type && type !== 'All') {
      conditions.push(eq(jobs.type, type));
    }

    const result = await db
      .select()
      .from(jobs)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(desc(jobs.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error('GET /api/jobs error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validation = jobSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const [newJob] = await db
      .insert(jobs)
      .values(validation.data)
      .returning();

    return NextResponse.json(newJob, { status: 201 });
  } catch (error) {
    console.error('POST /api/jobs error:', error);

    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    );
  }
}