import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds a subtle hover lift for cards that are links or buttons. */
  interactive?: boolean;
}

export function Card({ interactive = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-(--radius-card) border border-line bg-paper shadow-(--shadow-card)",
        interactive &&
          "transition-shadow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 hover:shadow-(--shadow-lift)",
        className,
      )}
      {...props}
    />
  );
}

export function CardMedia({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("relative aspect-4/3 w-full bg-canvas", className)} {...props} />;
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-2 p-4 sm:p-5", className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between gap-3 border-t border-line p-4 sm:px-5", className)} {...props} />;
}
