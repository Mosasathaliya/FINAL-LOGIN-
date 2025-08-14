"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { loginSchema } from "@/lib/schemas";
import { Lock, Mail, LogIn as LoginIcon } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/use-translation";
import { z } from "zod";

export default function LoginForm() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const currentLoginSchema = loginSchema(t);
  type LoginInput = z.infer<typeof currentLoginSchema>;

  const form = useForm<LoginInput>({
    resolver: zodResolver(currentLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginInput) {
    setIsLoading(true);
    
    // Frontend only: simulate a login
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (data.email === 'test@test.com' && data.password === 'password') {
      toast({
        title: t('auth.login.toast_success_title'),
        description: t('auth.login.toast_success_desc'),
      });
      router.push("/dashboard");
    } else {
      toast({
        variant: 'destructive',
        title: t('auth.login.toast_error_title'),
        description: t('auth.login.toast_error_desc'),
      });
    }
    
    setIsLoading(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.email_label')}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder={t('form.email_placeholder')} {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.password_label')}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder={t('form.password_placeholder')}
                    {...field}
                    className="pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground"></div>
          ) : (
             <>
              <LoginIcon className="mr-2 h-4 w-4" />
              {t('auth.login.button')}
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
