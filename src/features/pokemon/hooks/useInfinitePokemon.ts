import { useInfiniteQuery } from '@tanstack/react-query';
import { getPokemonPage } from '../api/pokemon.api';
import { pokemonKeys } from '../api/queryKeys';

export function useInfinitePokemon() {
  return useInfiniteQuery({
    queryKey: pokemonKeys.infinite(),
    queryFn: ({ pageParam, signal }) => getPokemonPage(pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
  });
}
