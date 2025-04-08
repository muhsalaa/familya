import { AuthLayout } from "@/components/layouts/auth-layout";
import { VerifyPage } from "@/features/auth/components/verify-page";

export default function VerifyRoute() {
  return (
    <AuthLayout>
      <VerifyPage />
    </AuthLayout>
  );
}
