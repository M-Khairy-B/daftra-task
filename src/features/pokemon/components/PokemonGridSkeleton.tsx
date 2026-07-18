import { PAGE_SIZE } from '../../../shared/utils/constants';
import { PokemonCardSkeleton } from './PokemonCardSkeleton';
import { PokemonGrid } from './PokemonGrid';

interface PokemonGridSkeletonProps {
  count?: number;
}

export function PokemonGridSkeleton({ count = PAGE_SIZE }: PokemonGridSkeletonProps) {
  return (
    <PokemonGrid>
      {Array.from({ length: count }, (_, i) => (
        <PokemonCardSkeleton key={i} />
      ))}
    </PokemonGrid>
  );
}
