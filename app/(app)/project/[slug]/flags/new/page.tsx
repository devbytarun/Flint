import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CreateFlagForm } from "@/components/flags/create-flag-form";
import { Card } from "@/components/ui/card";

export const metadata = { title: "New flag" };

export default async function NewFlagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-md">
      <Link
        href={`/project/${slug}/flags`}
        className="mb-3 inline-flex items-center gap-1.5 text-[13px] text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to flags</span>
      </Link>
      <Card>
        <h2 className="text-lg font-semibold tracking-tight">Create a flag</h2>
        <p className="mt-1 text-sm text-text-secondary">It starts disabled in every environment.</p>
        <div className="mt-6">
          <CreateFlagForm slug={slug} />
        </div>
      </Card>
    </div>
  );
}
