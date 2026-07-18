import { httpGet } from '../../../shared/lib/http';
import { PAGE_SIZE } from '../../../shared/utils/constants';
import { artworkUrl, idFromResourceUrl } from '../../../shared/utils/format';
import type {
  Pokemon,
  PokemonListResponse,
  PokemonPage,
} from '../types/pokemon.types';

// Derives each item's id and sprite from the list response so grid views
// never need a per-item detail request.
function toPokemonPage(response: PokemonListResponse, offset: number): PokemonPage {
  const items = response.results.map((resource) => {
    const id = idFromResourceUrl(resource.url);
    return { id, name: resource.name, spriteUrl: artworkUrl(id) };
  });

  const nextOffset = response.next ? offset + PAGE_SIZE : null;

  return { items, count: response.count, nextOffset };
}

export async function getPokemonPage(
  offset: number,
  signal?: AbortSignal,
): Promise<PokemonPage> {
  const response = await httpGet<PokemonListResponse>(
    `/pokemon?limit=${PAGE_SIZE}&offset=${offset}`,
    signal,
  );
  return toPokemonPage(response, offset);
}

export function getPokemonByIdOrName(
  idOrName: number | string,
  signal?: AbortSignal,
): Promise<Pokemon> {
  return httpGet<Pokemon>(`/pokemon/${idOrName}`, signal);
}
