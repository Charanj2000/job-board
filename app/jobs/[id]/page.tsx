import { db } from "@/db";
import { jobs } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

interface JobDetailProps {
  params: { id: string };
}

const timeAgo = (date: Date) => {
  const days = Math.floor(
    (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24),
  );
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
};

const JobDetailPage = async ({ params }: JobDetailProps) => {
  const job = await db
    .select()
    .from(jobs)
    .where(eq(jobs.id, Number(params.id)))
    .limit(1);

  if (job.length === 0) notFound();

  const j = job[0];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link href="/" className="text-blue-600 hover:underline text-sm">
        Back to Jobs
      </Link>

      <div className="bg-white border border-gray-200 rounded-xl p-8 mt-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{j.title}</h1>
            <p className="text-lg text-gray-600 font-medium mt-1">
              {j.company}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              j.type === "Remote"
                ? "bg-green-100 text-green-700"
                : j.type === "Full-time"
                  ? "bg-blue-100 text-blue-700"
                  : j.type === "Internship"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-gray-100 text-gray-700"
            }`}
          >
            {j.type}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
          <span>Location: {j.location}</span>
          {j.salary && <span>Salary: {j.salary}</span>}
          <span>Posted: {timeAgo(j.createdAt)}</span>
        </div>

        <hr className="my-6" />

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Job Description
          </h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
            {j.description}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Requirements
          </h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
            {j.requirements}
          </p>
        </div>

        {j.applyUrl && (
          <a
            href={j.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Apply Now
          </a>
        )}
      </div>
    </div>
  );
};

export default JobDetailPage;
