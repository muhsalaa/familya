import clsx from 'clsx';
import { LaptopMinimal, Moon, Sun } from 'lucide-react';

import { useTheme } from '@/components/common/theme-provider';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <>
      <div className="flex items-center w-full gap-1 px-2 pb-0.5">
        <Button
          variant="ghost"
          size="icon"
          className={clsx(
            theme === 'light' && 'bg-sidebar-accent hover:!bg-sidebar-accent',
            'flex-1',
          )}
          onClick={() => setTheme('light')}
        >
          <Sun className="h-10 w-10" />
          <span className="sr-only">Toggle light theme</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={clsx(
            theme === 'dark' && 'bg-sidebar-accent hover:!bg-sidebar-accent',
            'flex-1',
          )}
          onClick={() => setTheme('dark')}
        >
          <Moon className="h-10 w-10" />
          <span className="sr-only">Toggle dark theme</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={clsx(
            theme === 'system' && 'bg-sidebar-accent hover:!bg-sidebar-accent',
            'flex-1',
          )}
          onClick={() => setTheme('system')}
        >
          <LaptopMinimal className="h-10 w-10" />
          <span className="sr-only">Toggle system theme</span>
        </Button>
      </div>
    </>
  );
}
