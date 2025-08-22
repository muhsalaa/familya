import { AlertCircleIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ApiError } from '@/types/api';

export const ErrorDisplay = ({
  isError,
  error,
}: {
  isError: boolean;
  error: ApiError;
}) => {
  const { t } = useTranslation();

  if (!isError) return null;

  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>{t('general.some-error-occurred')}</AlertTitle>
      <AlertDescription>
        <p
          dangerouslySetInnerHTML={{
            __html: t(`error.${error.messageCode}`, error.errorArgs),
          }}
        />
        <ul className="list-inside list-disc text-sm">
          {error?.details?.map((detail) => (
            <li key={detail.field}>
              {t(`error.${detail.type}`, {
                field: t(`fields.${detail.field}`),
                arg1: detail.type !== 'regex' ? detail.requirement : undefined,
                defaultValue: detail.message,
              })}
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
};
