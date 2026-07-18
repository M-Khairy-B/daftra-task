import { useQuery } from '@tanstack/react-query';
import { getPokemonByIdOrName } from '../api/pokemon.api';
import { pokemonKeys } from '../api/queryKeys';

export function usePokemonDetail(id: string | number) {
  return useQuery({
    queryKey: pokemonKeys.detail(id),
    queryFn: ({ signal }) => getPokemonByIdOrName(id, signal),
    enabled: Boolean(id),
  });
}
