import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
export default function Page() {
  return (
    <Suspense>
      <AuthForm kind="sign-up" />
    </Suspense>
  );
}
