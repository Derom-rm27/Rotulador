import { Edit3, Trash2 } from "lucide-react";

export function LabelTable({ labels, selectedId, onSelect, onDelete }) {
  return (
    <section className="panel table-panel" aria-labelledby="labels-title">
      <div className="panel-heading">
        <div>
          <h2 id="labels-title">Etiquetas del dataset</h2>
          <p>{labels.length} clases configuradas</p>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tecla</th>
              <th>Color</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {labels.length === 0 ? (
              <tr>
                <td className="empty-labels" colSpan="5">
                  No hay etiquetas. Usa Nuevo para crear la primera clase del dataset.
                </td>
              </tr>
            ) : null}
            {labels.map((label) => (
              <tr className={label.id === selectedId ? "selected-row" : ""} key={label.id}>
                <td>
                  <button className="row-title" type="button" onClick={() => onSelect(label.id)}>
                    {label.name}
                  </button>
                </td>
                <td>
                  <kbd>{label.key || "Sin tecla"}</kbd>
                </td>
                <td>
                  <span className="color-cell">
                    <span className="color-dot" style={{ background: label.color }} />
                    {label.color}
                  </span>
                </td>
                <td>
                  <span className={label.active ? "status active" : "status inactive"}>
                    {label.active ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button type="button" aria-label={`Editar ${label.name}`} onClick={() => onSelect(label.id)}>
                      <Edit3 size={16} />
                    </button>
                    <button type="button" aria-label={`Eliminar ${label.name}`} onClick={() => onDelete(label.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
