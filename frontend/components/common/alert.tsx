import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

const tones: Record<AlertTone, { box: string; Icon: typeof Info }> = {
  info: { box: "border-forest/20 bg-forest-soft text-forest", Icon: Info },
  success: { box: "border-success/30 bg-success-soft text-success", Icon: CircleCheck },
  warning: { box: "border-warning/30 bg-warning-soft text-warning", Icon: TriangleAlert },
  danger: { box: "border-danger/30 bg-danger-soft text-danger", Icon: CircleAlert },
};

interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title?: ReactNode;
}

export function Alert({ tone = "info", title, className, children, ...props }: AlertProps) {
  const { box, Icon } = tones[tone];
  return (
    // Errors interrupt screen readers; everything else is announced politely.
    <div role={tone === "danger" ? "alert" : "status"} className={cn("flex gap-3 rounded-xl border p-4", box, className)} {...props}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="space-y-1 text-sm">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
