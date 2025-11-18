'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ReportsIndexPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirects the user to the operational reports page by default
    router.push('/dashboard/reports/operational');
  }, [router]);

  return (
    <div className="text-center p-8">
      <h1 className="text-xl text-slate-400">Loading reports...</h1>
    </div>
  );
}