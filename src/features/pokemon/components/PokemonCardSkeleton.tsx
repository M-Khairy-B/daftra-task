import { Skeleton } from '../../../shared/components/Skeleton';

export function PokemonCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
      <Skeleton className="aspect-square w-full rounded-xl" />
      <Skeleton className="mx-auto mt-3 h-4 w-2/3" />
      <Skeleton className="mx-auto mt-2 h-3 w-1/3" />
    </div>
  );
}
