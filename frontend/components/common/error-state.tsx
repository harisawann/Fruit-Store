import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { EmptyState } from "./empty-state";

/** Error panel with an optional retry action. Never show raw exception text to customers. */
export function ErrorState({ title, description, action, headingLevel }: { title: string; description?: string; action?: ReactNode; headingLevel?: "h1" | "h2" }) {
  return <EmptyState icon={TriangleAlert} title={title} description={description} action={action} headingLevel={headingLevel} />;
}
