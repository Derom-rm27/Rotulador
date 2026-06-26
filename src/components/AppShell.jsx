import { Database, FileJson, Keyboard, Tags } from "lucide-react";

const navItems = [
  { label: "Proyecto", icon: Database },
  { label: "Etiquetas", icon: Tags },
  { label: "Exportacion", icon: FileJson },
];

export function AppShell({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegacion principal">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Keyboard size={20} />
          </span>
          <div>
            <strong>Rotulador</strong>
            <span>Dataset de video</span>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button className={index === 0 ? "nav-item active" : "nav-item"} key={item.label}>
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="workspace">{children}</main>
    </div>
  );
}
