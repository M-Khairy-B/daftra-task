import { capitalize } from '../../../shared/utils/format';

// Full class strings listed statically so Tailwind's scanner can detect them.
const TYPE_CLASS: Record<string, string> = {
  normal: 'bg-type-normal',
  fire: 'bg-type-fire',
  water: 'bg-type-water',
  electric: 'bg-type-electric',
  grass: 'bg-type-grass',
  ice: 'bg-type-ice',
  fighting: 'bg-type-fighting',
  poison: 'bg-type-poison',
  ground: 'bg-type-ground',
  flying: 'bg-type-flying',
  psychic: 'bg-type-psychic',
  bug: 'bg-type-bug',
  rock: 'bg-type-rock',
  ghost: 'bg-type-ghost',
  dragon: 'bg-type-dragon',
  dark: 'bg-type-dark',
  steel: 'bg-type-steel',
  fairy: 'bg-type-fairy',
};

interface TypeBadgeProps {
  type: string;
}

export function TypeBadge({ type }: TypeBadgeProps) {
  const colorClass = TYPE_CLASS[type] ?? 'bg-slate-400';

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm ${colorClass}`}
    >
      {capitalize(type)}
    </span>
  );
}
