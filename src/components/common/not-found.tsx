import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router';

import HotAirBalloon from '@/assets/images/hot-air-balloon.svg?react';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { useStore } from '@/lib/store';

export const NotFound = () => {
  const setIsNotFound = useStore((state) => state.setIsNotFound);

  useEffect(() => {
    setIsNotFound(true);

    return () => {
      setIsNotFound(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-8 flex items-center justify-center flex-col gap-6 h-full">
      <HotAirBalloon className="w-1/2 h-auto" />
      <p className="text-center max-w-lg text-lg text-muted-foreground">
        Kamu terbang terlalu jauh, tidak ada apa-apa disini. Klik tombol dibawah
        untuk kembali ke beranda
      </p>
      <Button asChild size="lg">
        <Link to={paths.app.dashboard.getHref()}>
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </Button>
    </div>
  );
};
