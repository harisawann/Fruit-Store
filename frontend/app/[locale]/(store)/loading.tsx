import { CardSkeleton, Skeleton } from "@/components/common/skeleton";
import { Container } from "@/components/common/container";

/** Instant loading shell while a page streams in. */
export default function Loading() {
  return (
    <Container className="space-y-8 py-10">
      <Skeleton className="h-10 w-2/3 max-w-md" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </Container>
  );
}
