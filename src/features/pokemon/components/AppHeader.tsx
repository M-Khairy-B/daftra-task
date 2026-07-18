interface AppHeaderProps {
  subtitle: string;
}

export function AppHeader({ subtitle }: AppHeaderProps) {
  return (
    <header className="text-center">
      <h1 className="flex items-center justify-center gap-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        <span aria-hidden="true">⚡</span>
        Pokédex
      </h1>
      <p className="mt-2 text-sm text-slate-500 sm:text-base">{subtitle}</p>
    </header>
  );
}
