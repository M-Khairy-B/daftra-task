import type { ReactNode } from 'react';
import { AppHeader } from './AppHeader';
import { ViewTabs } from './ViewTabs';

interface ListPageShellProps {
  subtitle: string;
  children: ReactNode;
}

export function ListPageShell({ subtitle, children }: ListPageShellProps) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-emerald-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <AppHeader subtitle={subtitle} />
        <div className="mt-6">
          <ViewTabs />
        </div>
        <main className="mt-8">{children}</main>
      </div>
    </div>
  );
}
