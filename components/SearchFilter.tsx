"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

const JOB_TYPES = [
  "All",
  "Full-time",
  "Part-time",
  "Contract",
  "Remote",
  "Internship",
];

const SearchFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const selectedType = searchParams.get("type") || "All";

  const updateParams = useCallback(
    (q: string, type: string) => {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (type && type !== "All") params.set("type", type);
      router.push(`/?${params.toString()}`);
    },
    [router],
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    const timer = setTimeout(() => {
      updateParams(val, selectedType);
    }, 500);
    return () => clearTimeout(timer);
  };

  const handleType = (type: string) => {
    updateParams(search, type);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search jobs by title or company..."
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 text-black"
      />
      <div className="flex gap-2 flex-wrap">
        {JOB_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => handleType(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedType === type
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchFilter;
