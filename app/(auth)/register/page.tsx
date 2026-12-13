import Link from "next/link";

import { RegisterForm } from "@/components/auth/register-form";

export const metadata = { title: "Sign up · Flint" };

export default function RegisterPage() {
  return (
    <div className="animate-[flint-fade-in_240ms_ease-out]">
      <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[#091124]">Sign Up</h1>
      <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
        Create your account to configure feature flags across isolated environments.
      </p>

      <div className="mt-8">
        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-[14px] text-[#475569]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#1447E6] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
