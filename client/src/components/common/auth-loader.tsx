import * as React from 'react';

import { Loader } from '@/components/common/loader';
import { useSession } from '@/lib/auth';

export const AuthLoader = ({ children }: React.PropsWithChildren) => {
  const session = useSession();

  const authLoaded = React.useRef(false);
  const [showLoader, setShowLoader] = React.useState(true);

  React.useEffect(() => {
    // const rootLoaderComponent = document.getElementById(
    //   'root-loader-component',
    // );
    // if (rootLoaderComponent) {
    //   rootLoaderComponent.remove();
    // }

    // add minimum loading time of n
    const timeoutId = window.setTimeout(() => setShowLoader(false), 1000);

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if ((session.isPending && !authLoaded.current) || showLoader) {
    return <Loader />;
  }

  // make sure authloader runs once, this to prevent spinner on session change
  authLoaded.current = true;

  return <>{children}</>;
};
