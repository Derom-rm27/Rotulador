import { Download, Pencil } from "lucide-react";

function formatSavedAt(savedAt) {
  if (!savedAt) return "Autoguardado pendiente";
  return `Autoguardado local ${new Date(savedAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })}`;
}

export function ExportPanel({ annotations, labels, onExport, onSelectLabel, savedAt, selectedId }) {
  return (
    <section className="panel export-panel" aria-labelledby="export-title">
      <div>
        <h2 id="export-title">Exportar dataset</h2>
        <p>{annotations.length} segmentos listos para exportacion.</p>
        <p className="autosave-status">{formatSavedAt(savedAt)}</p>
      </div>
      <div className="export-actions">
        <button type="button" onClick={() => onExport("json")}>
          <Download size={16} />
          JSON
        </button>
        <button type="button" onClick={() => onExport("csv")}>
          <Download size={16} />
          CSV
        </button>
      </div>
      <div className="label-legend">
        {labels.length === 0 ? <span className="legend-empty">Sin etiquetas configuradas</span> : null}
        {labels.map((label) => (
          <button
            className={label.id === selectedId ? "label-chip selected" : "label-chip"}
            key={label.id}
            type="button"
            onClick={() => onSelectLabel(label.id)}
          >
            <i style={{ background: label.color }} />
            <span>{label.name}</span>
            <kbd>{label.key || "Sin tecla"}</kbd>
            <Pencil size={13} />
          </button>
        ))}
      </div>
    </section>
  );
}
