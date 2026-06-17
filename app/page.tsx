import { db } from "@/db";
import { jobs } from "@/db/schema";
import { ilike, eq, and } from "drizzle-orm";
import JobCard from "@/components/JobCard";
import SearchFilter from "@/components/SearchFilter";
import { Suspense } from "react";

export const revalidate = 0;

interface HomeProps {
  searchParams: { q?: string; type?: string };
}

const Home = async ({ searchParams }: HomeProps) => {
  const { q, type } = searchParams;

  const conditions = [];
  if (q) conditions.push(ilike(jobs.title, `%${q}%`));
  if (type && type !== "All") conditions.push(eq(jobs.type, type));

  const allJobs = await db
    .select()
    .from(jobs)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(jobs.createdAt);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Find Your Next Role 💼
        </h1>
        <p className="text-gray-500 mt-2">
          {allJobs.length} job{allJobs.length !== 1 ? "s" : ""} available
        </p>
      </div>

      <Suspense fallback={<div>Loading filters...</div>}>
        <SearchFilter />
      </Suspense>

      {allJobs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🔍</p>
          <h2 className="text-xl font-semibold text-gray-700">No jobs found</h2>
          <p className="text-gray-500 mt-2">Try a different search or filter</p>
        </div>
      ) : (
        <div className="space-y-4">
          {allJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
