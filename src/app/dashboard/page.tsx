
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { User, Menu, LayoutDashboard, UserCircle, Settings } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import LanguageToggle from "@/components/language-toggle";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dashboard() {
  const { t } = useTranslation();
  const router = useRouter();

  const handleLogout = async () => {
    router.push("/auth");
  };

  return (
    <>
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

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg z-50"
          >
            <Menu className="h-8 w-8" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="w-full rounded-t-lg">
          <SheetHeader>
            <SheetTitle className="text-center text-xl">Navigation</SheetTitle>
          </SheetHeader>
          <div className="grid grid-cols-3 gap-4 p-4">
            <Link href="/dashboard" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
              <LayoutDashboard className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
              <UserCircle className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Profile</span>
            </Link>
            <Link href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors">
              <Settings className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
