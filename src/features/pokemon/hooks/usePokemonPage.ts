import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { PAGE_SIZE } from '../../../shared/utils/constants';
import { getPokemonPage } from '../api/pokemon.api';
import { pokemonKeys } from '../api/queryKeys';

export function usePokemonPage(page: number) {
  const offset = (page - 1) * PAGE_SIZE;

  return useQuery({
    queryKey: pokemonKeys.list(page),
    queryFn: ({ signal }) => getPokemonPage(offset, signal),
    // Keep the current page visible while the next one loads.
    placeholderData: keepPreviousData,
  });
}
