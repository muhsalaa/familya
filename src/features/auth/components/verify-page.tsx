import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useSearchParams } from 'react-router';

import { Loader } from '@/components/common/loader';
import { Card, CardContent } from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useSession, verifyToken } from '@/lib/auth';

export function VerifyPage() {
  const { t } = useTranslation();
  const session = useSession();

  const [searchParams] = useSearchParams();
  const [error, setError] = React.useState(false);

  const token = searchParams.get('token');
  const callbackURL = searchParams.get('callbackURL');

  React.useEffect(() => {
    const handleTokenVerification = async (token: string) => {
      const { error, data } = await verifyToken(token);

      if (error?.status === 0) {
        setError(true);
      }

      if (data) {
        session.refetch();
      }
    };

    if (token && !session.data && !session.isPending) {
      handleTokenVerification(token);
    }
  }, [callbackURL, token, session]);

  if (session.data) {
    return (
      <Navigate to={callbackURL || paths.app.dashboard.getHref()} replace />
    );
  }

  if (!token) {
    return <Navigate to={paths.auth.login.getHref()} replace />;
  }

  return (
    <>
      {error ? (
        <div className="flex h-screen items-center justify-center">
          <Card className="text-center">
            <CardContent>
              <p className="font-bold mb-1">
                {t('auth.authentication-failed')}
              </p>
              <p className="text-sm text-muted-foreground">
                {t('auth.token-invalid')}{' '}
                <Link
                  to={paths.auth.login.getHref()}
                  className="text-primary underline"
                >
                  {t('auth.sign-in')}
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
}
