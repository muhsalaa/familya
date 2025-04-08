import { paths } from "@/config/paths";
import { useSession } from "@/lib/auth";

import { Navigate, useLocation } from "react-router";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const session = useSession();
  const location = useLocation();

  if (!session.data) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  return children;
};
