import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import EnglandFlag from '@/assets/images/england-flag.svg?react';
import IndoFlag from '@/assets/images/indo-flag.svg?react';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem('lang', language);
  };

  return (
    <>
      <div className="flex items-center w-full gap-1">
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
