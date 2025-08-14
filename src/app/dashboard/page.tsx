"use client";

import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import LanguageToggle from "@/components/language-toggle";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { t } = useTranslation();
  const router = useRouter();

  const handleLogout = async () => {
    router.push("/auth");
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background p-4 md:p-8">
      <div className="w-full max-w-6xl rounded-lg border bg-card p-4 md:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-primary">{t('dashboard.title')}</h1>
           <div className="flex items-center gap-4 self-end md:self-auto">
            <LanguageToggle />
            <form onSubmit={(e) => { e.preventDefault(); handleLogout(); }}>
              <Button variant="outline" type="submit">{t('dashboard.logout')}</Button>
            </form>
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-semibold">{t('dashboard.welcome')}</h2>
          <p className="text-muted-foreground mt-1">{t('dashboard.description')}</p>
        </div>
        
        <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>{t('dashboard.feature1_title')}</CardTitle>
                    <CardDescription>{t('dashboard.feature1_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        {t('dashboard.get_started')}
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t('dashboard.feature2_title')}</CardTitle>
                    <CardDescription>{t('dashboard.feature2_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        {t('dashboard.learn_more')}
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t('dashboard.feature3_title')}</CardTitle>
                    <CardDescription>{t('dashboard.feature3_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        {t('dashboard.explore')}
                    </Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
