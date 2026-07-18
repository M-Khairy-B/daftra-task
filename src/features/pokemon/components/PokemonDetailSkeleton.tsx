import { Skeleton } from '../../../shared/components/Skeleton';

export function PokemonDetailSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
      <div className="h-28 animate-pulse bg-slate-200" />
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="size-56 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
