import AuthTabs from '@/components/auth/auth-tabs';
import { Logo } from '@/components/auth/logo';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function AuthPage() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }
  
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mb-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <Logo className="h-36 w-36 md:h-48 md:w-48" />
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-wider uppercase">
              SPEED OF MATERY
            </h1>
            <p className="text-xl md:text-2xl font-bold text-foreground/80 mt-2 tracking-[0.2em] uppercase">
              DIGITAL CONSULTING
            </p>
          </div>
        </div>
      </div>
      <AuthTabs />
    </main>
  );
}
