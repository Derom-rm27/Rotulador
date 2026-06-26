import { Download } from "lucide-react";

export function ExportPanel({ annotations, labels, onExport }) {
  return (
    <section className="panel export-panel" aria-labelledby="export-title">
      <div>
        <h2 id="export-title">Exportar dataset</h2>
        <p>{annotations.length} segmentos listos para exportacion.</p>
      </div>
      <div className="export-actions">
        <button onClick={() => onExport("json")}>
          <Download size={16} />
          JSON
        </button>
        <button onClick={() => onExport("csv")}>
          <Download size={16} />
          CSV
        </button>
      </div>
      <div className="label-legend">
        {labels.map((label) => (
          <span key={label.id}>
            <i style={{ background: label.color }} />
            {label.name}
          </span>
        ))}
      </div>
    </section>
  );
}
