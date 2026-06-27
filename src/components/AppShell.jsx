import { ChevronRight, Database, FolderOpen, Keyboard, ListVideo, Play, Plus } from "lucide-react";

export function AppShell({ children, onFolderChange, onSelectVideo, selectedVideoId, videoItems }) {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Panel de proyecto">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Keyboard size={20} />
          </span>
          <div>
            <strong>Rotulador</strong>
            <span>Dataset de video</span>
          </div>
        </div>

        <section className="sidebar-section">
          <div className="sidebar-title">
            <span>Proyectos</span>
            <button type="button" aria-label="Nuevo proyecto">
              <Plus size={15} />
            </button>
          </div>
          <button className="project-item active" type="button">
            <span>
              Rotulado local
              <small>{videoItems.length || 0} videos</small>
            </span>
            <ChevronRight size={16} />
          </button>
        </section>

        <section className="sidebar-section">
          <div className="sidebar-title">
            <span>Dataset activo</span>
          </div>
          <button className="dataset-item active" type="button">
            <Database size={16} />
            <span>
              Dataset entrenamiento
              <small>Trabajo local</small>
            </span>
          </button>
        </section>

        <section className="sidebar-section videos-section">
          <div className="sidebar-title">
            <span>Videos</span>
          </div>

          <label className="folder-button">
            <FolderOpen size={15} />
            Seleccionar carpeta
            <input
              accept="video/*"
              multiple
              type="file"
              webkitdirectory=""
              onChange={onFolderChange}
            />
          </label>

          <div className="video-list" aria-label="Videos cargados">
            {videoItems.length === 0 ? (
              <p className="empty-videos">Selecciona una carpeta local con videos para comenzar.</p>
            ) : null}

            {videoItems.map((video) => (
              <button
                className={video.id === selectedVideoId ? "video-item active" : "video-item"}
                key={video.id}
                type="button"
                onClick={() => onSelectVideo(video)}
              >
                <ListVideo size={15} />
                <span>
                  {video.name}
                  <small>{video.path}</small>
                </span>
                {video.id === selectedVideoId ? <Play size={13} /> : null}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <main className="workspace">{children}</main>
    </div>
  );
}
