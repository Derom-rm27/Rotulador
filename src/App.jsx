import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "./components/AppShell";
import { ExportPanel } from "./components/ExportPanel";
import { LabelEditor } from "./components/LabelEditor";
import { LabelTable } from "./components/LabelTable";
import { VideoAnnotator } from "./components/VideoAnnotator";
import { usePersistentAnnotations } from "./hooks/usePersistentAnnotations";
import { usePersistentLabels } from "./hooks/usePersistentLabels";
import { isEditableElement, normalizeKey } from "./utils/keyboard";

const FRAME_RATE = 30;

const annotationModes = {
  frame: {
    label: "1 fotograma",
    seconds: 1 / FRAME_RATE,
  },
  fiveFrames: {
    label: "5 fotogramas",
    seconds: 5 / FRAME_RATE,
  },
  second: {
    label: "1 segundo",
    seconds: 1,
  },
};

const emptyDraft = () => ({
  id: crypto.randomUUID(),
  name: "",
  key: "",
  color: "#14b8a6",
  active: true,
});

function App() {
  const { labels, setLabels, activeKeys } = usePersistentLabels();
  const { annotations, setAnnotations } = usePersistentAnnotations();
  const videoRef = useRef(null);
  const [selectedId, setSelectedId] = useState(labels[0]?.id || "");
  const selectedLabel = labels.find((label) => label.id === selectedId);
  const [draft, setDraft] = useState(selectedLabel || emptyDraft);
  const [isCapturing, setIsCapturing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [annotationMode, setAnnotationMode] = useState("fiveFrames");

  const addAnnotation = useCallback(
    (label) => {
      const start = Number(videoRef.current?.currentTime ?? currentTime);
      const safeDuration = Number(videoRef.current?.duration || duration || 60);
      const stepSeconds = annotationModes[annotationMode].seconds;
      const end = Math.min(safeDuration, start + stepSeconds);
      const nextTime = Math.min(safeDuration, end);

      setAnnotations((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          labelId: label.id,
          labelName: label.name,
          key: label.key,
          mode: annotationMode,
          start: Number(start.toFixed(3)),
          end: Number(end.toFixed(3)),
        },
      ]);

      if (videoRef.current) videoRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [annotationMode, currentTime, duration, setAnnotations],
  );

  useEffect(() => {
    if (selectedLabel) setDraft(selectedLabel);
  }, [selectedLabel]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (isCapturing) {
        event.preventDefault();
        const key = normalizeKey(event);
        if (key) setDraft((current) => ({ ...current, key }));
        setIsCapturing(false);
        return;
      }

      if (isEditableElement(event.target)) return;

      const key = normalizeKey(event);
      const label = activeKeys.get(key);
      if (label) {
        event.preventDefault();
        addAnnotation(label);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeKeys, addAnnotation, isCapturing]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    function syncTime() {
      setCurrentTime(video.currentTime);
      if (Number.isFinite(video.duration)) setDuration(video.duration);
    }

    function syncPause() {
      setIsPlaying(false);
    }

    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("loadedmetadata", syncTime);
    video.addEventListener("pause", syncPause);
    video.addEventListener("ended", syncPause);
    return () => {
      video.removeEventListener("timeupdate", syncTime);
      video.removeEventListener("loadedmetadata", syncTime);
      video.removeEventListener("pause", syncPause);
      video.removeEventListener("ended", syncPause);
    };
  }, [videoUrl]);

  const duplicateKey = useMemo(() => {
    return labels.some((label) => label.key === draft.key && label.id !== draft.id);
  }, [draft.id, draft.key, labels]);

  function handleSave(event) {
    event.preventDefault();
    const normalizedDraft = {
      ...draft,
      name: draft.name.trim(),
    };

    setLabels((current) => {
      const exists = current.some((label) => label.id === normalizedDraft.id);
      if (exists) {
        return current.map((label) => (label.id === normalizedDraft.id ? normalizedDraft : label));
      }
      return [normalizedDraft, ...current];
    });

    setSelectedId(normalizedDraft.id);
  }

  function handleNew() {
    const nextDraft = emptyDraft();
    setDraft(nextDraft);
    setSelectedId("");
    setIsCapturing(false);
  }

  function handleDelete(id) {
    setLabels((current) => current.filter((label) => label.id !== id));
    setAnnotations((current) => current.filter((annotation) => annotation.labelId !== id));
    if (id === selectedId) handleNew();
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(URL.createObjectURL(file));
    setAnnotations([]);
    setCurrentTime(0);
    setIsPlaying(false);
  }

  function handlePlayPause() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  function handleStep(offset) {
    const nextTime = Math.max(0, Math.min(duration, currentTime + offset));
    if (videoRef.current) videoRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  function handleExport(format) {
    const payload = annotations.map((annotation) => {
      const label = labels.find((item) => item.id === annotation.labelId);
      return {
        label_id: annotation.labelId,
        label_name: label?.name || annotation.labelName,
        key: label?.key || annotation.key,
        mode: annotation.mode || "fiveFrames",
        start: annotation.start,
        end: annotation.end,
      };
    });

    const content =
      format === "json"
        ? JSON.stringify({ version: "2.0.0", annotations: payload }, null, 2)
        : [
            "label_id,label_name,key,mode,start,end",
            ...payload.map((item) =>
              [item.label_id, item.label_name, item.key, item.mode, item.start, item.end]
                .map((value) => `"${String(value).replaceAll('"', '""')}"`)
                .join(","),
            ),
          ].join("\n");

    const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rotulador-dataset.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <h1>Rotulado de secuencias de video</h1>
          <p>Configura etiquetas, asigna teclas y marca segmentos para crear datasets.</p>
        </div>
        <span className="version-chip">v2.0</span>
      </header>

      <div className="content-grid">
        <div className="primary-column">
          <VideoAnnotator
            annotationMode={annotationMode}
            annotationModes={annotationModes}
            annotations={annotations}
            currentTime={currentTime}
            duration={duration}
            isPlaying={isPlaying}
            labels={labels}
            videoRef={videoRef}
            videoUrl={videoUrl}
            onClear={() => setAnnotations([])}
            onFileChange={handleFileChange}
            onModeChange={setAnnotationMode}
            onPlayPause={handlePlayPause}
            onRemoveAnnotation={(id) => setAnnotations((current) => current.filter((item) => item.id !== id))}
            onStep={handleStep}
          />
        </div>

        <aside className="side-column" aria-label="Configuracion del dataset">
          <LabelEditor
            draft={draft}
            duplicateKey={duplicateKey}
            isCapturing={isCapturing}
            canDelete={Boolean(selectedLabel)}
            onCapture={() => setIsCapturing(true)}
            onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
            onDelete={() => selectedLabel && handleDelete(selectedLabel.id)}
            onNew={handleNew}
            onSave={handleSave}
          />
          <LabelTable
            labels={labels}
            selectedId={selectedId}
            onDelete={handleDelete}
            onSelect={setSelectedId}
          />
          <ExportPanel annotations={annotations} labels={labels} onExport={handleExport} />
        </aside>
      </div>
    </AppShell>
  );
}

export default App;
