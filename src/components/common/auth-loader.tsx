import * as React from 'react';

import { Spinner } from '@/components/ui/spinner';
import { useSession } from '@/lib/auth';

export const AuthLoader = ({ children }: { children: React.ReactNode }) => {
  const session = useSession();

  const authLoaded = React.useRef(false);

  if (session.isPending && !authLoaded.current) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Spinner size="xl" />
      </div>
    );
  }

  // make sure authloader runs once, this to prevent spinner on session change
  authLoaded.current = true;

  return <>{children}</>;
};
