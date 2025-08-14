
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { User, Menu, LayoutDashboard, UserCircle, Settings, X } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import LanguageToggle from "@/components/language-toggle";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Fab = ({
  icon,
  label,
  href,
  onClick,
  className,
  isRtl,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  isRtl: boolean;
}) => {
  const Component = href ? Link : 'button';
  const props = href ? { href } : { onClick };

  return (
    <div className={cn(
      "flex items-center gap-4",
      isRtl ? "flex-row-reverse" : "flex-row",
      className
    )}>
      <div className="bg-background/80 backdrop-blur-sm text-foreground rounded-md px-3 py-1 text-sm shadow-lg">
        {label}
      </div>
      <Component
        {...props}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-transform hover:scale-110"
      >
        {icon}
      </Component>
    </div>
  );
};


export default function Dashboard() {
  const { t, language } = useTranslation();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isRtl = language === 'ar';

  const handleLogout = async () => {
    router.push("/auth");
  };

  const navItems = [
    { href: "#", icon: <Settings className="h-6 w-6" />, label: t('dashboard.nav.settings') },
    { href: "#", icon: <UserCircle className="h-6 w-6" />, label: t('dashboard.nav.profile') },
    { href: "/dashboard", icon: <LayoutDashboard className={cn("h-6 w-6", isRtl && "transform -scale-x-100")} />, label: t('dashboard.nav.dashboard') },
  ];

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
        </div>
      </div>

      <div className={cn(
        "fixed bottom-6 z-50 flex items-end gap-4",
        isRtl ? "left-6 flex-row" : "right-6 flex-row-reverse"
      )}>
        {isRtl && (
           <button className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground border border-border shadow-lg hover:bg-muted transition-transform hover:scale-110">
              <span className="font-bold text-lg">N</span>
           </button>
        )}
        <div className={cn(
            "flex flex-col items-stretch gap-4",
            isRtl ? "items-start" : "items-end"
        )}>
            <div
            className={cn(
                "flex flex-col gap-4 transition-all duration-300 ease-in-out",
                isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
            )}
            >
            {navItems.map((item, index) => (
                <Fab
                key={item.label}
                href={item.href}
                icon={item.icon}
                label={item.label}
                isRtl={isRtl}
                className={cn(
                    "transition-all duration-300 ease-in-out",
                    isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: `${index * 50}ms` }}
                />
            ))}
            </div>

            <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-transform duration-300 ease-in-out hover:scale-110"
            )}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
            >
            <div className="relative h-8 w-8">
                <Menu className={cn("absolute transition-all duration-300", isMenuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100")}/>
                <X className={cn("absolute transition-all duration-300", isMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0")}/>
            </div>
            </button>
        </div>
        {!isRtl && (
           <button className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground border border-border shadow-lg hover:bg-muted transition-transform hover:scale-110">
              <span className="font-bold text-lg">N</span>
           </button>
        )}
      </div>
    </>
  );
}
