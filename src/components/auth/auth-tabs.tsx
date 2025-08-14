"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";
import { UserPlus, LogIn } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";


export default function AuthTabs() {
  const [activeTab, setActiveTab] = useState("login");
  const { t } = useTranslation();
  
  const handleSuccessRegistration = () => {
    setActiveTab("login");
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">{t('auth.login.tab')}</TabsTrigger>
        <TabsTrigger value="register">{t('auth.register.tab')}</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <Card className="border-2 border-transparent transition-all shadow-lg hover:shadow-primary/20">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <LogIn className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">{t('auth.login.title')}</CardTitle>
            <CardDescription>
              {t('auth.login.description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="register">
        <Card className="border-2 border-transparent transition-all shadow-lg hover:shadow-primary/20">
          <CardHeader className="text-center">
             <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <UserPlus className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">{t('auth.register.title')}</CardTitle>
            <CardDescription>
              {t('auth.register.description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm onSuccess={handleSuccessRegistration} />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
