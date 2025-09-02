"use client";
    import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
    return <div className="flex flex-col px-3 py-10 h-screen">
      <nav className="bg-gray-100 p-4">
        <div className="flex flex-row justify-between items-center">
          <h5>DBVidya</h5>
          <div className="flex flex-row gap-4">
            <Link href="/">Home</Link>
          </div>
        </div>
      </nav>
      <h5 className="text-2xl  mt-10">Welcome to DBVidya</h5>
      <h5 className="text-xl  mt-10">courses</h5>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-10 lg:px-24  px-3">
<div  onClick={() => router.push('/dimensional-modeling')} className="p-4  h-50 bg-gray-300 rounded-lg flex flex-col items-center justify-center"><h4 className="text-xl">Dimensional Modeling</h4></div>
<div  onClick={() => router.push('/oracle')} className="p-4 h-50  bg-gray-300 rounded-lg flex flex-col items-center justify-center"><h4 className="text-xl">Oracle</h4></div>
<div  onClick={() => router.push('/erwintool')} className="p-4  h-50 bg-gray-300 rounded-lg flex flex-col items-center justify-center"><h4 className="text-xl">ERWin Tool</h4></div>
      </div>
    </div>;
}