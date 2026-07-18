interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const ELLIPSIS = 'ellipsis' as const;
type PageItem = number | typeof ELLIPSIS;

// First and last page, the current page with one neighbor each side, `…` gaps.
function buildPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = new Set<number>([
    1,
    total,
    current,
    current - 1,
    current + 1,
  ]);

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];
  let previous = 0;
  for (const page of sorted) {
    if (page - previous > 1) items.push(ELLIPSIS);
    items.push(page);
    previous = page;
  }
  return items;
}

const baseButton =
  'inline-flex min-w-9 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-40';

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const items = buildPageItems(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-1"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`${baseButton} bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer`}
      >
        <span aria-hidden="true">‹</span>
        <span className="ml-1 hidden sm:inline">Previous</span>
        <span className="sr-only sm:hidden">Previous page</span>
      </button>

      {items.map((item, index) =>
        item === ELLIPSIS ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="px-2 text-slate-400"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === currentPage ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={`${baseButton} ${item === currentPage
                ? 'bg-slate-900 text-white cursor-pointer'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer'
              }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`${baseButton} bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer`}
      >
        <span className="mr-1 hidden sm:inline">Next</span>
        <span className="sr-only sm:hidden">Next page</span>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}
