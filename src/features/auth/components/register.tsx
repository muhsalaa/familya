import { ArrowLeft } from 'lucide-react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useSearchParams } from 'react-router';

import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { Loader } from '@/components/common/loader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useVerifyUserRegistration } from '@/features/auth/api/verify-user-registration';

export function RegisterVerification() {
  const { t } = useTranslation();

  const {
    mutateAsync: verifyUserRegistration,
    isSuccess,
    error: registerError,
    isError,
    data,
  } = useVerifyUserRegistration();

  const [searchParams] = useSearchParams();
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  const [successType, setSuccessType] = React.useState('');

  const token = searchParams.get('token');
  const action = searchParams.get('action');

  React.useEffect(() => {
    const handleTokenVerification = async (token: string) => {
      await verifyUserRegistration({
        token,
        acceptance: action === 'reject' ? false : true,
      });
    };

    if (token) {
      handleTokenVerification(token);
    }
  }, [token, action, verifyUserRegistration]);

  React.useEffect(() => {
    if (isSuccess) {
      setError('');

      if (data?.status === 'SUCCESS_REJECT_FAMILY') {
        setSuccess(t('family.success-reject-family'));
      }
      if (data?.status === 'SUCCESS_JOIN_FAMILY') {
        setSuccess(t('family.success-join-family', { arg1: data.familyName }));
        setSuccessType('SUCCESS_JOIN_FAMILY');
      }
      if (data?.status === 'SUCCESS_REGISTER') {
        setSuccess(t('family.success-register', { arg1: data.familyName }));
        setSuccessType('SUCCESS_REGISTER');
      } else {
        setSuccess(t('family.success-register-general'));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, data]);

  React.useEffect(() => {
    if (isError && registerError.messageCode) {
      setError(t(`error.${registerError.messageCode}`));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, registerError]);

  if (!token) {
    return <Navigate to={paths.auth.login.getHref()} replace />;
  }

  if (error) {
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
        <Card className="text-center max-w-lg">
          <CardContent>
            <p className="font-bold mb-1">{t('auth.authentication-failed')}</p>
            <p className="text-sm text-muted-foreground">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (success) {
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
        <Card className="text-center max-w-lg">
          <CardContent>
            <p className="font-bold mb-1">{success}</p>
            {successType === 'SUCCESS_REGISTER' ? (
              <Link to={paths.auth.login.getHref()}>
                <Button size="lg">
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t('general.go-to-login')}</span>
                </Button>
              </Link>
            ) : (
              <Link to={paths.app.dashboard.getHref()}>
                <Button size="lg">
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t('general.go-to-dashboard')}</span>
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return <Loader />;
}
