"use client";

import Image from "next/image";

export default function Preloader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
      {/* Ganti /logo.png dengan path logo kamu */}
      <Image
        src="/logo.png"
        alt="Logo"
        width={100}
        height={100}
        className="mb-6 animate-pulse"
      />
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 bg-white rounded-full animate-bounce [animation-delay:0.1s]" />
        <div className="w-4 h-4 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
        <div className="w-4 h-4 bg-white rounded-full animate-bounce [animation-delay:0.3s]" />
      </div>
      <p className="mt-4 text-sm text-white/70">Loading Portfolio...</p>
    </div>
  );
}
