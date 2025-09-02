"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function OraclePage() {
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();
  return (
    <div className="w-full h-screen relative">
          <nav className="bg-gray-100 p-4">
        <div className="flex flex-row justify-between items-center">
          <h5>DBVidya</h5>
          <div className="flex flex-row gap-4">
            <Link href="/">Home</Link>
          </div>
        </div>
      </nav>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <p className="text-gray-500">Loading courses...</p>
        </div>
      )}
      <iframe
        src="https://dbvidya.talentlms.com/catalog/info/id:128"
        className="w-full h-full border-0"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}