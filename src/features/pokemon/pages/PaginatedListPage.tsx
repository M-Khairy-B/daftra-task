import { useSearchParams } from 'react-router-dom';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PAGE_SIZE } from '../../../shared/utils/constants';
import { ListPageShell } from '../components/ListPageShell';
import { Pagination } from '../../../shared/components/Pagination';
import { PokemonCard } from '../components/PokemonCard';
import { PokemonGrid } from '../components/PokemonGrid';
import { PokemonGridSkeleton } from '../components/PokemonGridSkeleton';
import { usePokemonPage } from '../hooks/usePokemonPage';

// Keeps the current page in the URL so it's shareable and back/forward works.
function usePageParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const setPage = (next: number) => {
    setSearchParams({ page: String(next) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { page, setPage };
}

export function PaginatedListPage() {
  const { page, setPage } = usePageParam();
  const { data, isPending, isError, isPlaceholderData, refetch } = usePokemonPage(page);

  const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0;

  return (
    <ListPageShell subtitle="Discover and explore Pokémon with page controls">
      {isPending ? (
        <PokemonGridSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : (
        <>
          {/* Dim while fetching a new page so the transition reads clearly. */}
          <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
            <PokemonGrid>
              {data.items.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
              ))}
            </PokemonGrid>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
            <p className="text-sm text-slate-500">
              Page {page} of {totalPages} ({data.items.length} Pokémon shown)
            </p>
          </div>
        </>
      )}
    </ListPageShell>
  );
}
