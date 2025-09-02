"use client";
import { useState } from "react";

export default function DimensionalModelingPage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full h-screen relative">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <p className="text-gray-500">Loading courses...</p>
        </div>
      )}
      <iframe
        src="https://dbvidya.talentlms.com/catalog/info/id:131"
        className="w-full h-full border-0"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
