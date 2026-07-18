import { ErrorState } from '../../../shared/components/ErrorState';
import { Spinner } from '../../../shared/components/Spinner';
import { useIntersectionObserver } from '../../../shared/hooks/useIntersectionObserver';
import { ListPageShell } from '../components/ListPageShell';
import { PokemonCard } from '../components/PokemonCard';
import { PokemonGrid } from '../components/PokemonGrid';
import { PokemonGridSkeleton } from '../components/PokemonGridSkeleton';
import { useInfinitePokemon } from '../hooks/useInfinitePokemon';

export function InfiniteListPage() {
  const {
    data,
    isPending,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfinitePokemon();

  const sentinelRef = useIntersectionObserver<HTMLDivElement>({
    enabled: hasNextPage && !isFetchingNextPage,
    onIntersect: () => void fetchNextPage(),
  });

  const items = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <ListPageShell subtitle="Discover and explore Pokémon with infinite scroll">
      {isPending ? (
        <PokemonGridSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : (
        <>
          <PokemonGrid>
            {items.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </PokemonGrid>

          {/* Sentinel: entering the viewport triggers the next fetch. */}
          <div ref={sentinelRef} aria-hidden="true" className="h-px" />

          <div
            aria-live="polite"
            className="mt-8 flex flex-col items-center gap-4"
          >
            {hasNextPage ? (
              <button
                type="button"
                onClick={() => void fetchNextPage()}
                disabled={isFetchingNextPage}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-60"
              >
                {isFetchingNextPage && <Spinner className="size-4" />}
                {isFetchingNextPage ? 'Loading more…' : 'Load More'}
              </button>
            ) : (
              <p className="text-sm text-slate-400">You’ve caught them all! 🎉</p>
            )}
            <p className="text-sm text-slate-500">
              Showing {items.length} Pokémon
            </p>
          </div>
        </>
      )}
    </ListPageShell>
  );
}
