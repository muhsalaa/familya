import * as React from 'react';
import { Link, Navigate, useSearchParams } from 'react-router';

import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { paths } from '@/config/paths';
import { useSession, verifyToken } from '@/lib/auth';

export function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [error, setError] = React.useState(false);
  const session = useSession();

  const token = searchParams.get('token');
  const callbackURL = searchParams.get('callbackURL');

  React.useEffect(() => {
    const handleTokenVerification = async (token: string) => {
      const { error } = await verifyToken(token);

      if (error?.status === 0) {
        setError(true);
      }
    };

    if (token && !session.data && !session.isPending) {
      handleTokenVerification(token);
    }
  }, [callbackURL, session.data, session.isPending, token]);

  if (!token) {
    return <Navigate to={paths.auth.login.getHref()} replace />;
  }

  return (
    <>
      {error ? (
        <Card className="text-center">
          <CardContent>
            <p className="font-bold mb-1">Authentication Failed</p>
            <p className="text-sm text-muted-foreground">
              Token is Invalid or Expired. Request a new one at{' '}
              <Link
                to={paths.auth.login.getHref()}
                className="text-primary underline"
              >
                Sign In
              </Link>{' '}
              page.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex h-screen w-screen items-center justify-center">
          <Spinner size="xl" />
        </div>
      )}
    </>
  );
}
