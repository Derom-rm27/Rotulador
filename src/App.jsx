import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "./components/AppShell";
import { ExportPanel } from "./components/ExportPanel";
import { LabelEditor } from "./components/LabelEditor";
import { LabelTable } from "./components/LabelTable";
import { VideoAnnotator } from "./components/VideoAnnotator";
import { usePersistentAnnotations } from "./hooks/usePersistentAnnotations";
import { usePersistentLabels } from "./hooks/usePersistentLabels";
import { isInteractiveElement, normalizeKey } from "./utils/keyboard";

const DEFAULT_FRAME_RATE = 30;
const FPS_STORAGE_KEY = "rotulador.fps.v2";
const UNDO_KEY_STORAGE_KEY = "rotulador.undoKey.v2";

const annotationModes = {
  frame: {
    label: "1 fotograma",
  },
  fiveFrames: {
    label: "5 fotogramas",
  },
  second: {
    label: "1 segundo",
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
  const { annotations, savedAt, setAnnotations } = usePersistentAnnotations();
  const videoRef = useRef(null);
  const [videoItems, setVideoItems] = useState([]);
  const [selectedVideoId, setSelectedVideoId] = useState("");
  const [selectedId, setSelectedId] = useState(labels[0]?.id || "");
  const selectedLabel = labels.find((label) => label.id === selectedId);
  const [draft, setDraft] = useState(selectedLabel || emptyDraft);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isCapturingUndoKey, setIsCapturingUndoKey] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoName, setVideoName] = useState("");
  const [annotationMode, setAnnotationMode] = useState("fiveFrames");
  const [fps, setFps] = useState(() => {
    const stored = Number(window.localStorage.getItem(FPS_STORAGE_KEY));
    return Number.isFinite(stored) && stored > 0 ? stored : DEFAULT_FRAME_RATE;
  });
  const [undoKey, setUndoKey] = useState(() => {
    return window.localStorage.getItem(UNDO_KEY_STORAGE_KEY) || "Delete";
  });

  const addAnnotation = useCallback(
    (label) => {
      const start = Number(videoRef.current?.currentTime ?? currentTime);
      const safeDuration = Number(videoRef.current?.duration || duration || 60);
      const safeFps = Number.isFinite(fps) && fps > 0 ? fps : DEFAULT_FRAME_RATE;
      const stepSeconds =
        annotationMode === "frame" ? 1 / safeFps : annotationMode === "fiveFrames" ? 5 / safeFps : 1;
      const end = Math.min(safeDuration, start + stepSeconds);
      const nextTime = Math.min(safeDuration, end);
      const startFrame = Math.round(start * safeFps);
      const endFrame = Math.round(end * safeFps);

      setAnnotations((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          labelId: label.id,
          labelName: label.name,
          key: label.key,
          mode: annotationMode,
          fps: safeFps,
          startFrame,
          endFrame,
          start: Number(start.toFixed(3)),
          end: Number(end.toFixed(3)),
        },
      ]);

      if (videoRef.current) videoRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [annotationMode, currentTime, duration, fps, setAnnotations],
  );

  useEffect(() => {
    if (selectedLabel) setDraft(selectedLabel);
  }, [selectedLabel]);

  useEffect(() => {
    window.localStorage.setItem(UNDO_KEY_STORAGE_KEY, undoKey);
  }, [undoKey]);

  useEffect(() => {
    window.localStorage.setItem(FPS_STORAGE_KEY, String(fps));
  }, [fps]);

  const deleteLastAnnotation = useCallback(() => {
    setAnnotations((current) => {
      const last = current.at(-1);
      if (!last) return current;

      if (videoRef.current) videoRef.current.currentTime = last.start;
      setCurrentTime(last.start);
      return current.slice(0, -1);
    });
  }, [setAnnotations]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (isCapturing) {
        event.preventDefault();
        const key = normalizeKey(event);
        if (key) setDraft((current) => ({ ...current, key }));
        setIsCapturing(false);
        return;
      }

      if (isCapturingUndoKey) {
        event.preventDefault();
        const key = normalizeKey(event);
        if (key) setUndoKey(key);
        setIsCapturingUndoKey(false);
        return;
      }

      if (isInteractiveElement(event.target)) return;

      const key = normalizeKey(event);
      if (key === undoKey) {
        event.preventDefault();
        deleteLastAnnotation();
        return;
      }

      const label = activeKeys.get(key);
      if (label) {
        event.preventDefault();
        addAnnotation(label);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeKeys, addAnnotation, deleteLastAnnotation, isCapturing, isCapturingUndoKey, undoKey]);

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

  function selectVideo(item) {
    setSelectedVideoId(item.id);
    setVideoUrl(item.url);
    setVideoName(item.name);
    setCurrentTime(0);
    setIsPlaying(false);
  }

  function handleFolderChange(event) {
    const files = Array.from(event.target.files || []);
    const videoFiles = files
      .filter((file) => file.type.startsWith("video/") || /\.(mp4|mov|avi|mkv|webm)$/i.test(file.name))
      .sort((a, b) => a.name.localeCompare(b.name));

    videoItems.forEach((item) => URL.revokeObjectURL(item.url));

    const nextItems = videoFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      path: file.webkitRelativePath || file.name,
      url: URL.createObjectURL(file),
    }));

    setVideoItems(nextItems);
    event.target.value = "";

    if (nextItems.length > 0) {
      selectVideo(nextItems[0]);
    } else {
      setSelectedVideoId("");
      setVideoUrl("");
      setVideoName("");
      setCurrentTime(0);
      setIsPlaying(false);
    }
  }

  function handleClearAnnotations() {
    const shouldClear = window.confirm("Esto borrara todas las anotaciones guardadas localmente. ¿Continuar?");
    if (shouldClear) setAnnotations([]);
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

  function handleFpsChange(value) {
    const nextFps = Number(value);
    if (Number.isFinite(nextFps) && nextFps > 0 && nextFps <= 240) {
      setFps(nextFps);
    }
  }

  function getFrameRange(annotation) {
    const safeFps = Number(annotation.fps || fps || DEFAULT_FRAME_RATE);
    return {
      fps: safeFps,
      startFrame: Number.isFinite(annotation.startFrame)
        ? annotation.startFrame
        : Math.round(annotation.start * safeFps),
      endFrame: Number.isFinite(annotation.endFrame) ? annotation.endFrame : Math.round(annotation.end * safeFps),
    };
  }

  function handleExport(format) {
    const payload = annotations.map((annotation) => {
      const label = labels.find((item) => item.id === annotation.labelId);
      const frameRange = getFrameRange(annotation);
      return {
        label_id: annotation.labelId,
        label_name: label?.name || annotation.labelName,
        key: label?.key || annotation.key,
        mode: annotation.mode || "fiveFrames",
        fps: frameRange.fps,
        start: annotation.start,
        end: annotation.end,
        start_frame: frameRange.startFrame,
        end_frame: frameRange.endFrame,
      };
    });

    const content =
      format === "json"
        ? JSON.stringify({ version: "2.0.0", fps, annotations: payload }, null, 2)
        : [
            "label_id,label_name,key,mode,fps,start,end,start_frame,end_frame",
            ...payload.map((item) =>
              [
                item.label_id,
                item.label_name,
                item.key,
                item.mode,
                item.fps,
                item.start,
                item.end,
                item.start_frame,
                item.end_frame,
              ]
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
    <AppShell
      selectedVideoId={selectedVideoId}
      videoItems={videoItems}
      onFolderChange={handleFolderChange}
      onSelectVideo={selectVideo}
    >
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
            fps={fps}
            isPlaying={isPlaying}
            isCapturingUndoKey={isCapturingUndoKey}
            labels={labels}
            undoKey={undoKey}
            videoName={videoName}
            videoRef={videoRef}
            videoUrl={videoUrl}
            onClear={handleClearAnnotations}
            onCaptureUndoKey={() => setIsCapturingUndoKey(true)}
            onDeleteLastAnnotation={deleteLastAnnotation}
            onFpsChange={handleFpsChange}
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
          <ExportPanel
            annotations={annotations}
            labels={labels}
            savedAt={savedAt}
            selectedId={selectedId}
            onExport={handleExport}
            onSelectLabel={setSelectedId}
          />
        </aside>
      </div>
    </AppShell>
  );
}

export default App;
