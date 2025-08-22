import { BadgePlus } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import WelcomeHome from '@/assets/images/empty-bench.svg?react';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { useStore } from '@/lib/store';

export const NoFamily = () => {
  const { t } = useTranslation();

  const setIsNoFamily = useStore((state) => state.setIsNoFamily);

  useEffect(() => {
    setIsNoFamily(true);

    return () => {
      setIsNoFamily(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-8 flex items-center justify-center flex-col gap-6 h-full">
      <WelcomeHome className="w-full max-w-lg h-auto" />
      <h1 className="md:text-3xl text-2xl font-bold text-center">
        {t('family.create-family')}
      </h1>
      <p className="text-center max-w-lg md:text-lg text-muted-foreground">
        {t('family.create-family-description')}
      </p>
      <Link to={paths.app.family.create.getHref()}>
        <Button size="lg">
          <BadgePlus className="h-4 w-4" />
          <span>{t('family.create-family-button')}</span>
        </Button>
      </Link>
    </div>
  );
};
