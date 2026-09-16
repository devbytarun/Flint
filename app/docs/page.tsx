import { DocsViewer } from "@/components/docs/docs-viewer";
import { getCurrentUser } from "@/server/auth/current-user";

export const metadata = {
  title: "Documentation · Flint",
  description:
    "Developer-first feature flags, canary rollout guides, TypeScript SDK, and REST API documentation.",
};

export default async function DocsPage() {
  const user = await getCurrentUser();
  return <DocsViewer user={user} />;
}
