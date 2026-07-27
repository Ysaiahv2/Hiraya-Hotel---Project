/**
 * columns: [{ key, label, render?: (row) => node }]
 */
export default function Table({ columns, rows, emptyMessage = "No records found.", rowKey = "id" }) {
  if (!rows?.length) {
    return (
      <div className="card-surface p-12 text-center">
        <p className="font-display text-2xl text-burgundy/70">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="card-surface overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr className="bg-burgundy text-nude">
            {columns.map((col) => (
              <th key={col.key} className="px-5 py-4 font-body text-xs tracking-[0.15em] uppercase font-semibold whitespace-nowrap">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row[rowKey] ?? i}
              className={`border-b border-burgundy/10 last:border-0 ${i % 2 === 1 ? "bg-nude/20" : "bg-white"} hover:bg-rose/10 transition-colors`}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-4 font-body text-sm text-ink whitespace-nowrap">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
