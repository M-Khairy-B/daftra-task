import type { ReactNode } from 'react';

interface PokemonGridProps {
  children: ReactNode;
}

export function PokemonGrid({ children }: PokemonGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {children}
    </div>
  );
}
