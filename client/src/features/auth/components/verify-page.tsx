import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useSearchParams } from 'react-router';

import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { Loader } from '@/components/common/loader';
import { Card, CardContent } from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useSession, verifyToken } from '@/lib/auth';

export function VerifyPage() {
  const { t } = useTranslation();
  const session = useSession();

  const [searchParams] = useSearchParams();
  const [error, setError] = React.useState(false);

  const tokenRef = React.useRef<string | null>(null);

  const token = searchParams.get('token');
  const callbackURL = searchParams.get('callbackURL');

  React.useEffect(() => {
    const handleTokenVerification = async (token: string) => {
      const { error, data } = await verifyToken(token);
      console.log({ data });

      if (data) {
        session.refetch();
      } else if (error?.status === 0) {
        setError(true);
      }
    };

    if (token && !session.data && !session.isPending && !tokenRef.current) {
      tokenRef.current = token;
      handleTokenVerification(token);
    }
  }, [token, session]);

  if (session.data) {
    return (
      <Navigate to={callbackURL || paths.app.dashboard.getHref()} replace />
    );
  }

  if (!token) {
    return <Navigate to={paths.auth.login.getHref()} replace />;
  }

  if (error && !session.isPending) {
    return (
      <div className="flex h-screen items-center justify-center flex-col px-8">
        <div className="flex items-center gap-2 self-center mb-10">
          <div className="flex aspect-square size-12 items-center justify-center rounded-lg">
            <FamilyaIcon />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-roboto font-medium text-lg leading-none">
              Familya
            </span>
            <span className="text-sm text-muted-foreground">
              {t('general.family-management')}
            </span>
          </div>
        </div>
        <Card className="text-center">
          <CardContent>
            <p className="font-bold mb-1">{t('auth.authentication-failed')}</p>
            <p className="text-sm text-muted-foreground">
              {t('auth.token-invalid')}{' '}
              <Link to={paths.auth.login.getHref()} className="underline">
                {t('auth.sign-in')}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <Loader />;
}
