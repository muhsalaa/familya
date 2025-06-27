import { valibotResolver } from '@hookform/resolvers/valibot';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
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
import {
  authInputSchema,
  AuthInput,
} from '@/features/auth/schema/login-register-schema';
import { signIn } from '@/lib/auth';
import { ApiError } from '@/types/api';

export function RegisterForm() {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = React.useState(false);
  const [emailSent, setEmailSent] = React.useState(false);

  const [searchParams] = useSearchParams();
  const form = useForm<AuthInput>({
    resolver: valibotResolver(authInputSchema),
    defaultValues: {
      email: '',
    },
  });

  const redirectTo = searchParams.get('redirectTo');

  async function handleSubmit(input: AuthInput) {
    setIsLoading(true);

    const { error } = await signIn.magicLink({
      ...input,
      callbackURL: redirectTo || paths.app.dashboard.getHref(),
      name: 'from-register',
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
    form.reset();
  }

  return (
    <Card>
      {!emailSent && (
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{t('auth.create-account')}</CardTitle>
          <CardDescription>{t('auth.enter-email')}</CardDescription>
        </CardHeader>
      )}
      <CardContent className="grid gap-4">
        {emailSent ? (
          <div className="text-center">
            <p className="font-bold">{t('auth.registration-successful')}</p>
            <p className="text-sm text-muted-foreground">
              {t('auth.go-back-to')}{' '}
              <Link
                to={paths.auth.login.getHref(redirectTo)}
                className="underline underline-offset-4"
              >
                {t('auth.sign-in')}
              </Link>{' '}
              {t('auth.submit-magic-link')}
            </p>
          </div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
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
              <Button disabled={isLoading}>
                {isLoading ? t('auth.signing-up') : t('auth.create-account')}
              </Button>
              <div className="text-center text-sm">
                {t('auth.have-account')}{' '}
                <Link
                  to={paths.auth.login.getHref(redirectTo)}
                  className="underline underline-offset-4"
                >
                  {t('auth.sign-in')}
                </Link>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
