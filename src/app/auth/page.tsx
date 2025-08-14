import AuthTabs from '@/components/auth/auth-tabs';
import { Logo } from '@/components/auth/logo';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default async function AuthPage() {
  let user = null;
  let isSupabaseConfigured = false;

  // Check if Supabase variables are set
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    isSupabaseConfigured = true;
    try {
      const supabase = createClient();
      const {
        data,
      } = await supabase.auth.getUser();
      user = data.user;
    } catch (error) {
       // If createClient throws, it means config is missing.
       // We've already handled this by setting isSupabaseConfigured to false.
    }
  }
  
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
      {!isSupabaseConfigured && (
         <Alert variant="destructive" className="mb-4 max-w-md">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Configuration Error</AlertTitle>
            <AlertDescription>
                Your Supabase URL and Key are not configured. Please set them in your environment variables to enable authentication.
            </AlertDescription>
        </Alert>
      )}
      <AuthTabs />
    </main>
  );
}
