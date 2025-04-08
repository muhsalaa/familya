import { GalleryVerticalEnd } from "lucide-react";
import { useSession } from "@/lib/auth";
import { Navigate } from "react-router";

import { paths } from "@/config/paths";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = useSession();

  if (session.data) {
    return <Navigate to={paths.app.root.getHref()} replace />;
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Acme Inc.
        </a>
        {children}
      </div>
    </div>
  );
}
