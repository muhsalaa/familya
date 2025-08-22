import { useTranslation } from 'react-i18next';

import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { NotFound } from '@/components/common/not-found';

export default function NotFoundRoute() {
  const { t } = useTranslation();

  return (
    <div className="flex relative items-center justify-center gap-6 h-screen p-4">
      <div className="flex items-center gap-2 absolute top-8 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-8">
        <div className="flex aspect-square size-10 items-center justify-center rounded-lg">
          <FamilyaIcon />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-roboto font-medium text-sm leading-none">
            Familya
          </span>
          <span className="text-xs text-muted-foreground">
            {t('general.family-management')}
          </span>
        </div>
      </div>
      <NotFound />
    </div>
  );
}
