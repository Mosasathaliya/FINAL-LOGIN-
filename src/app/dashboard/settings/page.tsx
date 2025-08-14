
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { X, Check } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

const themes = [
  { name: 'default', color: 'hsl(176 71% 42%)' },
  { name: 'green', color: 'hsl(142 71% 45%)' },
  { name: 'blue', color: 'hsl(221 83% 53%)' },
  { name: 'orange', color: 'hsl(25 95% 53%)' },
  { name: 'rose', color: 'hsl(347 77% 53%)' },
  { name: 'violet', color: 'hsl(262 82% 58%)' },
];

export default function SettingsPage() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center bg-background p-4 md:p-8">
      <div className="absolute top-4 right-4">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href="/dashboard" aria-label="Close settings page">
            <X className="h-6 w-6" />
          </Link>
        </Button>
      </div>
      
      <div className="w-full max-w-4xl">
        <Card className="border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-foreground">{t('settings.title')}</CardTitle>
            <CardDescription>{t('settings.description')}</CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {themes.map((themeOption) => (
            <div key={themeOption.name} className="flex flex-col items-center gap-2">
              <Button
                variant="outline"
                className={cn(
                  "h-20 w-20 rounded-full border-4 transition-all duration-300",
                  theme === themeOption.name ? 'border-primary' : 'border-muted'
                )}
                style={{ backgroundColor: themeOption.color }}
                onClick={() => setTheme(themeOption.name)}
              >
                {theme === themeOption.name && <Check className="h-8 w-8 text-primary-foreground" />}
              </Button>
              <span className="text-sm font-medium text-muted-foreground capitalize">
                {t(`settings.themes.${themeOption.name}` as any)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
