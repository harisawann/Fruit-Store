import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { Card, CardBody, CardMedia } from "./card";

/** Placeholder block shown while content loads. Decorative: screen readers skip it. */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-line", className)} {...props} />;
}

/** Matches the shape of the product card built in Phase 7. */
export function CardSkeleton() {
  return (
    <Card aria-busy="true">
      <CardMedia>
        <Skeleton className="absolute inset-0 rounded-none" />
      </CardMedia>
      <CardBody>
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="mt-3 h-11 w-full rounded-xl" />
      </CardBody>
    </Card>
  );
}
