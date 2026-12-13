import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { AuthSplitShell } from "@/components/auth/auth-split-shell";
import { getCurrentUser } from "@/server/auth/current-user";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (user) redirect("/projects");

  return <AuthSplitShell>{children}</AuthSplitShell>;
}
