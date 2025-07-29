"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="absolute top-1/2 left-1/2 mb-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center">
      <span className="from-foreground bg-linear-to-b to-transparent bg-clip-text text-[10rem] leading-none font-extrabold text-transparent">
        404
      </span>
      <h2 className="font-heading my-2 text-2xl font-bold">
        Something&apos;s missing
      </h2>
      <p>
        Sorry, the page you are looking for doesn&apos;t exist or has been
        moved.
      </p>

      <div className="mt-8 flex justify-center gap-3">
        {/* Go back (Solid Style) */}
        <Link
          href="/"
          className="group flex items-center relative px-6 py-2 rounded-xl text-white font-medium bg-primary hover:bg-[var(--muted)] transition shadow-lg cursor-pointer"
        >
          Go back
        </Link>

        {/* Back to Home (Outline Style) */}
        <Link
          href="/dashboard"
          className="group flex items-center relative px-6 py-2 rounded-xl border border-primary text-primary bg-transparent hover:bg-primary hover:text-white transition shadow cursor-pointer"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
