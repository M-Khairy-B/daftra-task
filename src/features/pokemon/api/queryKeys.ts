// Single source of truth for cache keys; shared prefixes let related queries
// be invalidated together (e.g. `lists()` drops every paginated page).
export const pokemonKeys = {
  all: ['pokemon'] as const,

  lists: () => [...pokemonKeys.all, 'list'] as const,
  list: (page: number) => [...pokemonKeys.lists(), page] as const,

  infinite: () => [...pokemonKeys.all, 'infinite'] as const,

  detail: (id: number | string) => [...pokemonKeys.all, 'detail', id] as const,
};
