import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', label: 'Page Controls' },
  { to: '/infinite', label: 'Infinite Scroll' },
] as const;

// Real links so each view is its own URL (shareable, back-button friendly).
export function ViewTabs() {
  return (
    <nav aria-label="List view" className="flex justify-center">
      <div className="inline-flex gap-1 rounded-xl bg-white/70 p-1 shadow-sm ring-1 ring-slate-200">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
