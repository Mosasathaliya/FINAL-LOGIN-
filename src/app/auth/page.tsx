"use client";

import AuthTabs from '@/components/auth/auth-tabs';
import { Logo } from '@/components/auth/logo';
import LanguageToggle from '@/components/language-toggle';
import { useTranslation } from '@/hooks/use-translation';

export default function AuthPage() {
  const { t } = useTranslation();

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 relative">
       <div className="absolute top-4 right-4">
        <LanguageToggle />
      </div>
      <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mb-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <Logo className="h-28 w-28 md:h-48 md:w-48" />
          <div className="flex flex-col items-center justify-center text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-wider uppercase">
              {t('auth.title')}
            </h1>
            <p className="text-lg md:text-2xl font-bold text-foreground/80 mt-2 tracking-[0.2em] uppercase">
              {t('auth.subtitle')}
            </p>
          </div>
        </div>
      </div>
      <AuthTabs />
    </main>
  );
}
