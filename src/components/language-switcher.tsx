
"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation();

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card p-1 shadow-sm">
      <Button
        variant={language === 'en' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => setLanguage("en")}
        className={cn(
          "transition-all",
           language === 'en' ? 'text-primary-foreground' : 'text-muted-foreground'
        )}
      >
        EN
      </Button>
      <Button
        variant={language === 'ar' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => setLanguage("ar")}
        className={cn(
          "transition-all",
           language === 'ar' ? 'text-primary-foreground' : 'text-muted-foreground'
        )}
      >
        AR
      </Button>
    </div>
  );
}
