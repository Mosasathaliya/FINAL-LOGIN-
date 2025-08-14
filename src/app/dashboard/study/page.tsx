
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function StudyPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-4 right-4">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href="/dashboard" aria-label="Close study page">
            <X className="h-6 w-6" />
          </Link>
        </Button>
      </div>
      {/* This is a blank dashboard page for studying. */}
    </main>
  );
}
