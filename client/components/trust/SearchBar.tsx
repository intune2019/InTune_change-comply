import React from "react";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <label className="sr-only">Search</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search reports, policies, programs..."
        className="w-full rounded-md border border-border/50 bg-background/40 py-2 pl-10 pr-3 text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
      />
      <svg
        className="absolute left-3 top-2.5 h-5 w-5 text-white/50"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path
          d="M21 21l-4.35-4.35"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="11"
          cy="11"
          r="6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
