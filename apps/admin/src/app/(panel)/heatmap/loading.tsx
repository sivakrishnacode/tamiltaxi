import { Skeleton } from "@/components/ui/skeleton";

export default function HeatmapLoading() {
  return (
    <div aria-busy="true" aria-label="Loading heatmap">
      <div className="mb-6 space-y-2">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="grid gap-4 lg:h-[calc(100dvh-13rem)] lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_340px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <Skeleton className="h-[65vh] rounded-xl lg:h-auto" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}
