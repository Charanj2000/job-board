import Link from "next/link";
import type { Job } from "@/db/schema";

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => {
  const timeAgo = (date: Date) => {
    const days = Math.floor(
      (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    return `${days} days ago`;
  };

  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
              {job.title}
            </h2>
            <p className="text-gray-600 mt-1 font-medium">{job.company}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ml-4 ${
              job.type === "Remote"
                ? "bg-green-100 text-green-700"
                : job.type === "Full-time"
                  ? "bg-blue-100 text-blue-700"
                  : job.type === "Internship"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-gray-100 text-gray-700"
            }`}
          >
            {job.type}
          </span>
        </div>

        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <span>📍 {job.location}</span>
          {job.salary && <span>💰 {job.salary}</span>}
          <span>🕐 {timeAgo(job.createdAt)}</span>
        </div>

        <p className="mt-3 text-gray-600 text-sm line-clamp-2">
          {job.description}
        </p>
      </div>
    </Link>
  );
};

export default JobCard;
