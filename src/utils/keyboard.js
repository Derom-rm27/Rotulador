const DISPLAY_NAMES = {
  " ": "Espacio",
  ArrowUp: "Flecha arriba",
  ArrowDown: "Flecha abajo",
  ArrowLeft: "Flecha izquierda",
  ArrowRight: "Flecha derecha",
  Delete: "Delete",
  Backspace: "Backspace",
  Escape: "Esc",
};

export function normalizeKey(event) {
  if (!event) return "";

  const parts = [];
  if (event.ctrlKey) parts.push("Ctrl");
  if (event.altKey) parts.push("Alt");
  if (event.shiftKey) parts.push("Shift");
  if (event.metaKey) parts.push("Meta");

  const key = event.key === " " ? " " : event.key;
  const isModifierOnly = ["Control", "Alt", "Shift", "Meta"].includes(key);

  if (!isModifierOnly) {
    parts.push(DISPLAY_NAMES[key] || key.toUpperCase());
  }

  return parts.join("+");
}

export function isEditableElement(target) {
  const tagName = target?.tagName?.toLowerCase();
  return tagName === "input" || tagName === "textarea" || target?.isContentEditable;
}

export function isInteractiveElement(target) {
  const tagName = target?.tagName?.toLowerCase();
  return (
    isEditableElement(target) ||
    tagName === "button" ||
    tagName === "select" ||
    tagName === "option" ||
    tagName === "label" ||
    target?.closest?.("button,a,label,select,[role='button']")
  );
}
