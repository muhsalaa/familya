import { valibotResolver } from '@hookform/resolvers/valibot';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { paths } from '@/config/paths';
import {
  AuthInput,
  authInputSchema,
} from '@/features/auth/schema/login-register-schema';
import { signIn } from '@/lib/auth';
import { ApiError } from '@/types/api';

const COUNTDOWN_DURATION = 120; // seconds
const COUNTDOWN_KEY = 'magicLinkCountdownEnd';

export function LoginForm() {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = React.useState(false);
  const [emailSent, setEmailSent] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);

  const [searchParams] = useSearchParams();
  const form = useForm<AuthInput>({
    resolver: valibotResolver(authInputSchema),
    defaultValues: {
      email: '',
    },
  });

  const redirectTo = searchParams.get('redirectTo');

  async function submitHandler(input: AuthInput) {
    setIsLoading(true);

    const { error } = await signIn.magicLink({
      email: input.email,
      callbackURL: redirectTo || paths.app.dashboard.getHref(),
    });

    if (error) {
      const { messageCode, details, message } = error as unknown as ApiError;
      const msg = messageCode
        ? t(`error.${messageCode}`, { arg1: details?.[0]?.field })
        : message || t('error.general');

      setIsLoading(false);
      toast.error(<span dangerouslySetInnerHTML={{ __html: msg }} />);
      return;
    }

    setEmailSent(true);
    setIsLoading(false);
    setCountdown(COUNTDOWN_DURATION);

    // Store the end time in localStorage
    const endTime = Date.now() + COUNTDOWN_DURATION * 1000;
    localStorage.setItem(COUNTDOWN_KEY, endTime.toString());
    localStorage.setItem('loginMail', input.email);
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    const storedEndTime = localStorage.getItem(COUNTDOWN_KEY);

    if (storedEndTime) {
      const endTime = parseInt(storedEndTime, 10);
      const now = Date.now();
      if (endTime > now) {
        setEmailSent(true);
        setCountdown(Math.floor((endTime - now) / 1000));
      } else {
        localStorage.removeItem(COUNTDOWN_KEY);
      }
    }
  }, []);

  React.useEffect(() => {
    let timer: number;
    if (countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            localStorage.removeItem('magicLinkCountdownEnd');
            setEmailSent(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <div className="flex flex-col gap-6">
      <Card>
        {!emailSent && (
          <CardHeader className="text-center">
            <CardTitle className="text-lg">{t('auth.welcome')}</CardTitle>
            <CardDescription>
              {t('auth.login-with-email-description')}
            </CardDescription>
          </CardHeader>
        )}
        <CardContent>
          {emailSent ? (
            <div className="text-center">
              <p className="font-bold mb-1">{t('auth.magic-link-sent')}</p>
              <p
                className="text-sm text-muted-foreground"
                dangerouslySetInnerHTML={{
                  __html: t('auth.check-your-email', {
                    arg1:
                      form.getValues('email') ||
                      localStorage.getItem('loginMail'),
                  }),
                }}
              />
              {countdown > 0 && (
                <p className="text-sm text-muted-foreground mt-4">
                  {t('auth.resend-in')} <b>{formatTime(countdown)}</b>
                </p>
              )}
            </div>
          ) : (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(submitHandler)}
                className="grid gap-4"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.email')}</FormLabel>
                      <FormControl>
                        <Input placeholder="father@familya.id" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? t('auth.sending') : t('auth.send-magic-link')}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// "cookie": "lang=en; sidebar_state=true",
