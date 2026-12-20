import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface StateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
  /** Use "h1" when this panel is the main content of the page (404, error). Default h2. */
  headingLevel?: "h1" | "h2";
}

/** Friendly "nothing here" panel: empty cart, no search results, page not built yet. */
export function EmptyState({ title, description, icon: Icon = Inbox, action, className, headingLevel: Heading = "h2" }: StateProps) {
  return (
    <div className={cn("mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center", className)}>
      <span className="grid size-16 place-items-center rounded-full bg-brand-soft text-forest">
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <Heading className="text-2xl">{title}</Heading>
      {description && <p className="text-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
