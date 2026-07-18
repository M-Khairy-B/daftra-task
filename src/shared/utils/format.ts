// Extracts the numeric id from a resource URL, e.g. ".../pokemon/25/" -> 25.
export function idFromResourceUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : NaN;
}

// Built from the id so list views can show sprites without a detail request.
export function artworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function formatDexId(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}

// PokéAPI reports height in decimetres.
export function dmToMeters(decimetres: number): string {
  return `${(decimetres / 10).toFixed(1)} m`;
}

// PokéAPI reports weight in hectograms.
export function hgToKg(hectograms: number): string {
  return `${(hectograms / 10).toFixed(1)} kg`;
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
