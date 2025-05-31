import { valibotResolver } from '@hookform/resolvers/valibot';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useSearchParams } from 'react-router';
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
import { LoginInput, loginInputSchema, signIn } from '@/lib/auth';

const COUNTDOWN_DURATION = 120; // seconds

export function LoginForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [emailSent, setEmailSent] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);

  const [searchParams] = useSearchParams();
  const form = useForm<LoginInput>({
    resolver: valibotResolver(loginInputSchema),
    defaultValues: {
      email: '',
    },
  });

  const redirectTo = searchParams.get('redirectTo');

  async function submitHandler(input: LoginInput) {
    setIsLoading(true);

    const { error } = await signIn.magicLink({
      email: input.email,
      callbackURL: redirectTo || paths.app.dashboard.getHref(),
    });

    if (error) {
      setIsLoading(false);
      toast.error(error.message);
      return;
    }

    setEmailSent(true);
    setIsLoading(false);
    setCountdown(COUNTDOWN_DURATION);
    form.reset();

    // Store the end time in localStorage
    const endTime = Date.now() + COUNTDOWN_DURATION * 1000;
    localStorage.setItem('magicLinkCountdownEnd', endTime.toString());
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    const storedEndTime = localStorage.getItem('magicLinkCountdownEnd');
    if (storedEndTime) {
      const endTime = parseInt(storedEndTime, 10);
      const now = Date.now();
      if (endTime > now) {
        setEmailSent(true);
        setCountdown(Math.floor((endTime - now) / 1000));
      } else {
        localStorage.removeItem('magicLinkCountdownEnd');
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
            <CardTitle className="text-xl">Welcome</CardTitle>
            <CardDescription>
              Login with your email using a magic link
            </CardDescription>
          </CardHeader>
        )}
        <CardContent>
          {emailSent ? (
            <div className="text-center">
              <p className="font-bold mb-1">Magic link sent!</p>
              <p className="text-sm text-muted-foreground">
                Check your registered email for a login link.
              </p>
              {countdown > 0 && (
                <p className="text-sm text-muted-foreground mt-4">
                  Didn&apos;t receive your email? Resend in{' '}
                  {formatTime(countdown)}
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="father@familya.id" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Sending...' : 'Send Magic Link'}
                </Button>
                <div className="text-center text-sm">
                  Don&apos;t have an account?{' '}
                  <Link
                    to={paths.auth.register.getHref(redirectTo)}
                    className="underline underline-offset-4"
                  >
                    Sign up
                  </Link>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
