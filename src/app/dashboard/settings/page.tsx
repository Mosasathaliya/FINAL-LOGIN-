
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function SettingsPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center bg-background p-4 md:p-8">
      <div className="absolute top-4 right-4">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href="/dashboard" aria-label="Close settings page">
            <X className="h-6 w-6" />
          </Link>
        </Button>
      </div>
      
      {/* Settings page is intentionally blank as per user request. */}
    </main>
  );
}
