import Link from "next/link";

// First, last, and the current page with its neighbours; null marks a gap.
function pageList(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((n) => n >= 1 && n <= pages)
    .sort((a, b) => a - b);
  return shown.flatMap((n, i): (number | null)[] => {
    const gap = i ? n - shown[i - 1] : 1;
    // A gap of one page shows that page instead of "…".
    return gap === 1 ? [n] : gap === 2 ? [n - 1, n] : [null, n];
  });
}

export function Pagination({
  page,
  pages,
  href,
  className,
  label = "Pages",
}: {
  page: number;
  pages: number;
  href: (page: number) => string;
  className: string;
  label?: string;
}) {
  if (pages <= 1) return null;
  return (
    <nav className={className} aria-label={label}>
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="pager-step">
          <span aria-hidden="true">←</span> Previous
        </Link>
      ) : (
        <span className="pager-step" aria-disabled="true">
          <span aria-hidden="true">←</span> Previous
        </span>
      )}
      <ol>
        {pageList(page, pages).map((n, i) => (
          <li key={n ?? `gap-${i}`}>
            {n === null ? (
              <span className="pager-gap" aria-hidden="true">
                …
              </span>
            ) : n === page ? (
              <span aria-current="page" aria-label={`Page ${n}`}>
                {n}
              </span>
            ) : (
              <Link href={href(n)} aria-label={`Page ${n}`}>
                {n}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {page < pages ? (
        <Link href={href(page + 1)} rel="next" className="pager-step">
          Next <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span className="pager-step" aria-disabled="true">
          Next <span aria-hidden="true">→</span>
        </span>
      )}
    </nav>
  );
}
