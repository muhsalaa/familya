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
import { RegisterInput, registerInputSchema, signUp } from '@/lib/auth';

export function RegisterForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [emailSent, setEmailSent] = React.useState(false);

  const [searchParams] = useSearchParams();
  const form = useForm<RegisterInput>({
    resolver: valibotResolver(registerInputSchema),
    defaultValues: {
      email: '',
      name: '',
    },
  });

  const redirectTo = searchParams.get('redirectTo');

  async function handleSubmit(input: RegisterInput) {
    setIsLoading(true);

    // empty password for boiler plate because we use magic link instead
    const { error } = await signUp.email({
      ...input,
      password:
        Math.random().toString() + Date.now() + Math.random().toString(),
    });

    if (error) {
      setIsLoading(false);
      toast.error(error.message);
      return;
    }

    setEmailSent(true);
    setIsLoading(false);
  }

  return (
    <Card>
      {!emailSent && (
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create an account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
      )}
      <CardContent className="grid gap-4">
        {emailSent ? (
          <div className="text-center">
            <p className="font-bold"> Registration successful!</p>
            <p className="text-sm text-muted-foreground">
              You can go back to{' '}
              <Link
                to={paths.auth.login.getHref(redirectTo)}
                className="underline underline-offset-4"
              >
                Sign in
              </Link>{' '}
              page and submit your email to get the magic link.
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
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="father@familya.id"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Terrence Arnault" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button disabled={isLoading}>
                {isLoading ? 'Signing up...' : 'Create Account'}
              </Button>
              <div className="text-center text-sm">
                Already have an account?{' '}
                <Link
                  to={paths.auth.login.getHref(redirectTo)}
                  className="underline underline-offset-4"
                >
                  Sign in
                </Link>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
