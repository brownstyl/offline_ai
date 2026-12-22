import { useState } from "react";
import { Table2 } from "lucide-react";

export default function ChartCard({
  title,
  description,
  children,
  table,
  className = "",
}) {
  const [showTable, setShowTable] = useState(false);

  return (
    <section className={`card chart-card ${className}`.trim()}>
      <header className="card-head">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        {table ? (
          <button
            type="button"
            className="ghost-btn ghost-btn-sm"
            aria-pressed={showTable}
            onClick={() => setShowTable((current) => !current)}
          >
            <Table2 size={15} aria-hidden="true" />
            {showTable ? "View chart" : "View table"}
          </button>
        ) : null}
      </header>

      <div className="chart-body">
        {showTable && table ? (
          <div className="table-scroll">
            <table className="data-table compact">
              <caption className="sr-only">{title} data</caption>
              <thead>
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={`${title}-row-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${title}-cell-${rowIndex}-${cellIndex}`}>
                        {typeof cell === "number" ? cell.toLocaleString() : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
