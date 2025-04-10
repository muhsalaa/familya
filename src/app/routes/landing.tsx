import { Navigate } from 'react-router';

import { paths } from '@/config/paths';

export default function LandingPage() {
  return <Navigate to={paths.auth.login.getHref()} replace />;
}
