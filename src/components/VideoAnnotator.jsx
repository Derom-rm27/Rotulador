import { FileVideo, Pause, Play, SkipBack, SkipForward, Upload } from "lucide-react";

function formatTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0;
  const totalMillis = Math.round(safeSeconds * 1000);
  const minutes = Math.floor(totalMillis / 60000);
  const remaining = Math.floor((totalMillis % 60000) / 1000);
  const millis = totalMillis % 1000;
  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
}

export function VideoAnnotator({
  annotationMode,
  annotationModes,
  annotations,
  currentTime,
  duration,
  isPlaying,
  labels,
  onClear,
  onFileChange,
  onModeChange,
  onPlayPause,
  onRemoveAnnotation,
  onStep,
  videoRef,
  videoUrl,
}) {
  return (
    <section className="video-workspace" aria-label="Rotulador de secuencias de video">
      <div className="video-toolbar">
        <label className="upload-button">
          <Upload size={16} />
          Cargar video
          <input accept="video/*" type="file" onChange={onFileChange} />
        </label>
        <div className="mode-control" aria-label="Unidad de rotulado">
          {Object.entries(annotationModes).map(([value, mode]) => (
            <button
              className={annotationMode === value ? "active" : ""}
              key={value}
              type="button"
              onClick={() => onModeChange(value)}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <div className="timecode">{formatTime(currentTime)}</div>
      </div>

      <div className="video-stage">
        {videoUrl ? (
          <video ref={videoRef} src={videoUrl} onClick={onPlayPause} />
        ) : (
          <div className="sample-frame">
            <img alt="Fotograma de ejemplo para rotulado de video" src="/sample-video-frame.png" />
            <div className="sample-overlay">
              <FileVideo size={24} />
              <span>Carga un video para iniciar el rotulado</span>
            </div>
          </div>
        )}
      </div>

      <div className="transport">
        <button aria-label="Retroceder un cuadro" onClick={() => onStep(-1 / 30)}>
          <SkipBack size={17} />
        </button>
        <button className="play-button" aria-label="Reproducir o pausar" onClick={onPlayPause}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button aria-label="Avanzar un cuadro" onClick={() => onStep(1 / 30)}>
          <SkipForward size={17} />
        </button>
        <span>{formatTime(duration)}</span>
      </div>

      <div className="timeline" aria-label="Linea de tiempo de anotaciones">
        <div className="playhead" style={{ left: `${duration ? (currentTime / duration) * 100 : 0}%` }} />
        {annotations.map((annotation) => {
          const label = labels.find((item) => item.id === annotation.labelId);
          const left = duration ? (annotation.start / duration) * 100 : 0;
          const width = duration ? ((annotation.end - annotation.start) / duration) * 100 : 3;
          return (
            <button
              className="segment"
              key={annotation.id}
              style={{
                left: `${Math.max(0, left)}%`,
                width: `${Math.max(2, width)}%`,
                background: label?.color || "#14b8a6",
              }}
              title={`${label?.name || "Etiqueta"} ${formatTime(annotation.start)} - ${formatTime(annotation.end)}`}
              onClick={() => onRemoveAnnotation(annotation.id)}
            />
          );
        })}
      </div>

      <div className="annotation-list">
        <div className="annotation-heading">
          <strong>Secuencias anotadas</strong>
          <button onClick={onClear}>Limpiar</button>
        </div>
        {annotations.length === 0 ? (
          <p>
            Tecla de etiqueta = marca {annotationModes[annotationMode].label} y avanza al siguiente bloque.
          </p>
        ) : (
          annotations
            .slice(-5)
            .reverse()
            .map((annotation) => {
              const label = labels.find((item) => item.id === annotation.labelId);
              return (
                <div className="annotation-row" key={annotation.id}>
                  <span className="color-dot" style={{ background: label?.color }} />
                  <span>{label?.name || "Etiqueta eliminada"}</span>
                  <code>
                    {formatTime(annotation.start)} - {formatTime(annotation.end)}
                  </code>
                </div>
              );
            })
        )}
      </div>
    </section>
  );
}
