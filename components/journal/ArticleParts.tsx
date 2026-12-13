import Link from "next/link";

/** H2s are phrased as the questions people ask, so they can anchor an answer. */
export function Q({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="prose-h2">
      {children}
    </h2>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="prose-p">{children}</p>;
}

/** A number pulled straight from the record set, shown with its sample size. */
export function Figure({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="figure-stat">
      <p className="figure-value">{value}</p>
      <p className="figure-label">{label}</p>
      {note && <p className="figure-note">{note}</p>}
    </div>
  );
}

export type Column = { key: string; head: string; align?: "left" | "right" };
export type Row = Record<string, React.ReactNode> & { key: string; href?: string };

export function DataTable({ columns, rows, caption }: { columns: Column[]; rows: Row[]; caption: string }) {
  return (
    <figure className="data-table">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} scope="col" className={col.align === "right" ? "num" : undefined}>
                  {col.head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                {columns.map((col, i) => (
                  <td key={col.key} className={col.align === "right" ? "num" : undefined}>
                    {i === 0 && row.href ? (
                      <Link href={row.href} className="text-link">
                        {row[col.key]}
                      </Link>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** How a number was produced. Stated on the page, never left implicit. */
export function Method({ children }: { children: React.ReactNode }) {
  return (
    <aside className="method">
      <p className="eyebrow">How this was measured</p>
      <div>{children}</div>
    </aside>
  );
}

/** Descriptive internal links, kept close to the claim they support. */
export function Related({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="related-links">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="chip">
          {link.label}
        </Link>
      ))}
    </div>
  );
}
