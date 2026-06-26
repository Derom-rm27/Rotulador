import { Plus, Save, Trash2 } from "lucide-react";

export function LabelEditor({
  canDelete,
  draft,
  duplicateKey,
  isCapturing,
  onChange,
  onCapture,
  onDelete,
  onNew,
  onSave,
}) {
  return (
    <aside className="panel editor-panel" aria-labelledby="editor-title">
      <div className="panel-heading">
        <div>
          <h2 id="editor-title">Editar etiqueta</h2>
          <p>Define clase, tecla y color.</p>
        </div>
      </div>

      <form className="editor-form" onSubmit={onSave}>
        <label>
          <span>Nombre de la etiqueta</span>
          <input
            value={draft.name}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder="Ej. Giro a la izquierda"
          />
        </label>

        <label>
          <span>Tecla asignada</span>
          <button
            className={isCapturing ? "capture-button capturing" : "capture-button"}
            type="button"
            onClick={onCapture}
          >
            {isCapturing ? "Presiona una tecla..." : draft.key || "Capturar tecla"}
          </button>
        </label>

        {duplicateKey ? (
          <p className="form-warning">Esta tecla ya esta asignada a otra etiqueta.</p>
        ) : null}

        <label>
          <span>Color de segmento</span>
          <input
            className="color-input"
            value={draft.color}
            type="color"
            onChange={(event) => onChange({ color: event.target.value })}
          />
        </label>

        <label className="switch-row">
          <span>Activo</span>
          <input
            checked={draft.active}
            type="checkbox"
            onChange={(event) => onChange({ active: event.target.checked })}
          />
        </label>

        <div className="editor-actions">
          <button className="secondary-button" type="button" onClick={onNew}>
            <Plus size={16} />
            Nuevo
          </button>
          <button className="danger-button" disabled={!canDelete} type="button" onClick={onDelete}>
            <Trash2 size={16} />
            Eliminar
          </button>
          <button className="primary-button" disabled={!draft.name.trim() || !draft.key || duplicateKey} type="submit">
            <Save size={16} />
            Guardar
          </button>
        </div>
      </form>
    </aside>
  );
}
