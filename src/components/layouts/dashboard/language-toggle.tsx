import clsx from 'clsx';
import Cookies from 'js-cookie';
import { useTranslation } from 'react-i18next';

import EnglandFlag from '@/assets/images/england-flag.svg?react';
import IndoFlag from '@/assets/images/indo-flag.svg?react';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    Cookies.set('lang', language);
  };

  return (
    <>
      <div className="flex items-center w-full gap-1 px-2 pb-0.5">
        <Button
          variant="ghost"
          size="icon"
          className={clsx(
            i18n.language === 'id' &&
              'bg-sidebar-accent hover:!bg-sidebar-accent',
            'flex-1',
          )}
          onClick={() => changeLanguage('id')}
        >
          <IndoFlag />
          <span className="sr-only">Toggle Indonesian Language</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={clsx(
            i18n.language === 'en' &&
              'bg-sidebar-accent hover:!bg-sidebar-accent',
            'flex-1',
          )}
          onClick={() => changeLanguage('en')}
        >
          <EnglandFlag />
          <span className="sr-only">Toggle English Language</span>
        </Button>
      </div>
    </>
  );
}
