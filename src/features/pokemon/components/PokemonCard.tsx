import { Link } from 'react-router-dom';
import { capitalize, formatDexId } from '../../../shared/utils/format';
import type { PokemonListItem } from '../types/pokemon.types';

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      <div className="flex aspect-square items-center justify-center rounded-xl bg-slate-50">
        <img
          src={pokemon.spriteUrl}
          alt={capitalize(pokemon.name)}
          loading="lazy"
          width={160}
          height={160}
          className="size-4/5 object-contain transition-transform group-hover:scale-105"
        />
      </div>
      <h2 className="mt-3 text-center text-base font-semibold text-slate-900">
        {capitalize(pokemon.name)}
      </h2>
      <p className="text-center text-sm text-slate-400">{formatDexId(pokemon.id)}</p>
    </Link>
  );
}
