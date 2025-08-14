import AuthTabs from '@/components/auth/auth-tabs';
import { Logo } from '@/components/auth/logo';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mb-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <Logo className="h-36 w-36 md:h-48 md:w-48" />
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-xl font-bold text-foreground/80 tracking-[0.2em] uppercase">
              Speed of Matery
            </h1>
            <p className="text-4xl md:text-6xl font-extrabold text-foreground mt-2">
              DIGITAL CONSULTING
            </p>
          </div>
        </div>
      </div>
      <AuthTabs />
    </main>
  );
}
