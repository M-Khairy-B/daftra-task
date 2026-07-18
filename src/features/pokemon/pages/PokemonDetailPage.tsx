import { useNavigate, useParams } from 'react-router-dom';
import { ErrorState } from '../../../shared/components/ErrorState';
import {
  capitalize,
  dmToMeters,
  formatDexId,
  hgToKg,
} from '../../../shared/utils/format';
import { PokemonDetailSkeleton } from '../components/PokemonDetailSkeleton';
import { StatBar } from '../components/StatBar';
import { TypeBadge } from '../components/TypeBadge';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import type { Pokemon } from '../types/pokemon.types';

function resolveArtwork(pokemon: Pokemon): string | null {
  return (
    pokemon.sprites.other?.['official-artwork']?.front_default ??
    pokemon.sprites.front_default
  );
}

export function PokemonDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data: pokemon, isPending, isError, refetch } = usePokemonDetail(id);

  const goBack = () => {
    // Prefer real history so scroll position is restored; fall back to the list.
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="min-h-dvh bg-linear-to-b from-fuchsia-50 via-white to-white">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <span aria-hidden="true">←</span> Back to List
        </button>

        <div className="mt-6">
          {isPending ? (
            <PokemonDetailSkeleton />
          ) : isError ? (
            <ErrorState
              title="Pokémon not found"
              message="We couldn’t load this Pokémon. It may not exist, or the network failed."
              onRetry={() => void refetch()}
            />
          ) : (
            <DetailContent pokemon={pokemon} />
          )}
        </div>
      </div>
    </div>
  );
}

function DetailContent({ pokemon }: { pokemon: Pokemon }) {
  const artwork = resolveArtwork(pokemon);

  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
      <header className="bg-linear-to-r from-brand-500 to-pink-500 px-6 py-8 text-center text-white">
        <h1 className="flex items-center justify-center gap-2 text-3xl font-bold tracking-tight">
          <span aria-hidden="true">⚡</span>
          {capitalize(pokemon.name)}
        </h1>
        <p className="mt-1 text-white/80">{formatDexId(pokemon.id)}</p>
      </header>

      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
        {/* Left: artwork, types, physical attributes */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex size-56 items-center justify-center rounded-full bg-slate-50">
            {artwork && (
              <img
                src={artwork}
                alt={capitalize(pokemon.name)}
                width={200}
                height={200}
                className="size-4/5 object-contain"
              />
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {pokemon.types.map(({ type }) => (
              <TypeBadge key={type.name} type={type.name} />
            ))}
          </div>

          <dl className="grid w-full grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <dt className="text-sm text-slate-500">📏 Height</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">
                {dmToMeters(pokemon.height)}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <dt className="text-sm text-slate-500">⚖️ Weight</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">
                {hgToKg(pokemon.weight)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: base stats, abilities, base experience */}
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900">Base Stats</h2>
            <div className="mt-4 space-y-3">
              {pokemon.stats.map((stat) => (
                <StatBar
                  key={stat.stat.name}
                  name={stat.stat.name}
                  value={stat.base_stat}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Abilities</h2>
            <ul className="mt-3 space-y-2">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <li key={ability.name} className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {capitalize(ability.name.replace('-', ' '))}
                  </span>
                  {is_hidden && (
                    <span className="text-xs text-slate-400">(Hidden)</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Base Experience</h2>
            <p className="mt-1 text-2xl font-bold text-brand-600">
              {pokemon.base_experience} XP
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
