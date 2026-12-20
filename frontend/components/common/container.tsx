import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("container-page", className)} {...props} />;
}

/** Vertical rhythm for page sections. */
export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("py-10 sm:py-14 lg:py-20", className)} {...props} />;
}
