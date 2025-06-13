import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import HotAirBalloon from '@/assets/images/hot-air-balloon.svg?react';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { useStore } from '@/lib/store';

export const NotFound = () => {
  const setIsNotFound = useStore((state) => state.setIsNotFound);
  const { t } = useTranslation();

  useEffect(() => {
    setIsNotFound(true);

    return () => {
      setIsNotFound(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-8 flex items-center justify-center flex-col gap-6 h-full">
      <h1 className="text-3xl mb-6 font-bold text-center">
        {t('notFound.title')}
      </h1>
      <HotAirBalloon className="w-full max-w-lg h-auto" />
      <p className="text-center max-w-lg text-lg text-muted-foreground">
        {t('notFound.description')}
      </p>
      <Link to={paths.app.dashboard.getHref()}>
        <Button size="lg">
          <ArrowLeft className="h-4 w-4" />
          <span>{t('notFound.backButton')}</span>
        </Button>
      </Link>
    </div>
  );
};
