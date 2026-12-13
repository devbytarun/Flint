import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";

export const metadata = { title: "Sign in · Flint" };

export default function LoginPage() {
  return (
    <div className="animate-[flint-fade-in_240ms_ease-out]">
      <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[#091124]">Sign In</h1>
      <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
        Enter your email and password to open your feature flag workspace.
      </p>

      <div className="mt-8">
        <LoginForm />
      </div>

      <p className="mt-6 text-center text-[14px] text-[#475569]">
        New to Flint?{" "}
        <Link href="/register" className="font-semibold text-[#1447E6] hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
