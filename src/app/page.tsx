import AuthTabs from '@/components/auth/auth-tabs';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8 flex flex-col items-center">
        <Image
          src="/logo.png"
          alt="Speed of Mastery Logo"
          width={150}
          height={150}
          className="mb-4"
        />
        <h1 className="text-5xl font-bold text-foreground font-headline">
          SPEED OF MASTERY
        </h1>
        <p className="text-muted-foreground mt-2 text-2xl font-semibold tracking-wider">
          AI PARTNER
        </p>
      </div>
      <AuthTabs />
    </main>
  );
}

    