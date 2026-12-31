import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2, X } from "lucide-react";
import { getLineChunks, type ClickableChunk } from "./chunk-engine";
import { FILM_LESSONS, type FilmLessonData } from "./lessons-data";
import { SceneSvgStage } from "./SceneSvgStage";
import { LESSONS } from "../lessons";
import { findVocabEntriesInChunk } from "../vocab-crossref";
import "./dialogue-film.css";

interface DialogueFilmPlayerProps {
  lessonNo: number;
  onSelectLesson?: (lessonNo: number) => void;
  initialLineTarget?: { lessonNo: number; lineIdx: number; seq: number } | null;
  selectedVocabIds?: Set<string>;
  onToggleSelectedVocab?: (id: string) => void;
}

const SCENE_BADGE_CLASSES = ["s1", "s2", "s3", "s4"] as const;

const FILM_IMAGE_SCENES = new Set([
  "1-1", "1-2", "1-3", "1-4",
  "2-1", "2-2", "2-3", "2-4",
  "3-1", "3-2", "3-3", "3-4",
  "4-1", "4-2", "4-3", "4-4",
  "5-1", "5-2", "5-3", "5-4",
  "6-1", "6-2", "6-4",
  "7-1", "7-2", "7-3", "7-4",
  "8-1", "8-2", "8-3",
]);

function filmSceneAssetPath(baseUrl: string, lessonNo: number, sceneNum: number): string {
  const padded = String(lessonNo).padStart(2, "0");
  return `${baseUrl}assets/film/bai-${padded}-canh-${sceneNum}.webp`;
}

export const DialogueFilmPlayer: React.FC<DialogueFilmPlayerProps> = ({
  lessonNo,
  onSelectLesson,
  initialLineTarget,
  selectedVocabIds,
  onToggleSelectedVocab,
}) => {
  const lesson: FilmLessonData = useMemo(
    () => FILM_LESSONS.find((l) => l.no === lessonNo) ?? FILM_LESSONS[0],
    [lessonNo],
  );

  const baseUrl = import.meta.env.BASE_URL;

  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [between, setBetween] = useState(false);
  const [fresh, setFresh] = useState(true);
  const [started, setStarted] = useState(false);

  const [mode, setMode] = useState<"all" | "shadow" | "role">("all");
  const [role, setRole] = useState<"both" | "yui" | "ren">("both");
  const [speed, setSpeed] = useState(1);
  const [gap, setGap] = useState(2);

  const [furiOn, setFuriOn] = useState(true);
  const [hideText, setHideText] = useState(false);
  const [showVi, setShowVi] = useState<boolean>(() => {
    try {
      return localStorage.getItem("hoiThoaiDichViet") !== "off";
    } catch {
      return true;
    }
  });

  const [shadowPromptOn, setShadowPromptOn] = useState(false);
  const [finishOn, setFinishOn] = useState(false);
  const [audioStatus, setAudioStatus] = useState<{
    kind: "loading" | "retrying" | "error";
    message: string;
  } | null>(null);
  const [sceneBanner, setSceneBanner] = useState<{
    key: string;
    num: string;
    title: string;
    jp: string;
  } | null>(null);
  const [selectedChunk, setSelectedChunk] = useState<{
    lineIdx: number;
    chunk: ClickableChunk;
  } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const explainRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bubbleLastTapRef = useRef<{ ts: number; x: number; y: number }>({ ts: 0, x: 0, y: 0 });
  const bubbleTouchHandledAtRef = useRef(0);

  // Playback mutable refs so async audio / timers always read fresh state
  const stateRef = useRef({
    idx: 0,
    playing: false,
    paused: false,
    between: false,
    sequence: false,
    mode: "all" as "all" | "shadow" | "role",
    role: "both" as "both" | "yui" | "ren",
    speed: 1,
    gap: 2,
    token: 0,
  });

  stateRef.current.idx = idx;
  stateRef.current.playing = playing;
  stateRef.current.paused = paused;
  stateRef.current.between = between;
  stateRef.current.mode = mode;
  stateRef.current.role = role;
  stateRef.current.speed = speed;
  stateRef.current.gap = gap;

  const retryTimerRef = useRef<{
    id: number | null;
    rem: number;
    startedAt: number;
    fn: (() => void) | null;
  }>({ id: null, rem: 0, startedAt: 0, fn: null });
  const loadIndicatorTimerRef = useRef<{
    id: number | null;
    rem: number;
    startedAt: number;
    fn: (() => void) | null;
  }>({ id: null, rem: 0, startedAt: 0, fn: null });
  const stallTimerRef = useRef<{
    id: number | null;
    rem: number;
    startedAt: number;
    fn: (() => void) | null;
  }>({ id: null, rem: 0, startedAt: 0, fn: null });
  const gapTimerRef = useRef<{
    id: number | null;
    rem: number;
    startedAt: number;
    fn: (() => void) | null;
  }>({ id: null, rem: 0, startedAt: 0, fn: null });
  const bannerTimerRef = useRef<number | null>(null);
  const lastSceneRef = useRef<number>(lesson.lines[0]?.s ?? 0);

  const clearTimer = useCallback(
    (ref: React.MutableRefObject<{ id: number | null; rem: number; startedAt: number; fn: (() => void) | null }>) => {
      if (ref.current.id !== null) {
        window.clearTimeout(ref.current.id);
        ref.current.id = null;
      }
      ref.current.rem = 0;
      ref.current.fn = null;
    },
    [],
  );

  const setTimer = useCallback(
    (
      ref: React.MutableRefObject<{ id: number | null; rem: number; startedAt: number; fn: (() => void) | null }>,
      fn: () => void,
      ms: number,
    ) => {
      clearTimer(ref);
      ref.current.fn = fn;
      ref.current.rem = Math.max(0, ms);
      ref.current.startedAt = performance.now();
      ref.current.id = window.setTimeout(() => {
        ref.current.id = null;
        ref.current.rem = 0;
        const cb = ref.current.fn;
        ref.current.fn = null;
        cb?.();
      }, ms);
    },
    [clearTimer],
  );

  const suspendTimer = useCallback(
    (ref: React.MutableRefObject<{ id: number | null; rem: number; startedAt: number; fn: (() => void) | null }>) => {
      if (ref.current.id !== null) {
        window.clearTimeout(ref.current.id);
        ref.current.id = null;
        ref.current.rem = Math.max(0, ref.current.rem - (performance.now() - ref.current.startedAt));
      }
    },
    [],
  );

  const resumeTimer = useCallback(
    (ref: React.MutableRefObject<{ id: number | null; rem: number; startedAt: number; fn: (() => void) | null }>) => {
      if (ref.current.id === null && ref.current.fn && ref.current.rem > 0) {
        const fn = ref.current.fn;
        const rem = ref.current.rem;
        ref.current.startedAt = performance.now();
        ref.current.id = window.setTimeout(() => {
          ref.current.id = null;
          ref.current.rem = 0;
          const cb = ref.current.fn;
          ref.current.fn = null;
          cb?.();
        }, rem);
      }
    },
    [],
  );

  const applyPreservesPitch = useCallback((el: HTMLAudioElement) => {
    const anyEl = el as HTMLAudioElement & {
      preservesPitch?: boolean;
      mozPreservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
    };
    anyEl.preservesPitch = true;
    anyEl.mozPreservesPitch = true;
    anyEl.webkitPreservesPitch = true;
  }, []);

  const killAudioElement = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    el.onloadstart = null;
    el.oncanplay = null;
    el.onplaying = null;
    el.onwaiting = null;
    el.onended = null;
    el.onerror = null;
    try {
      el.pause();
      el.removeAttribute("src");
      el.load();
    } catch {
      // Ignore media teardown quirks
    }
  }, []);

  const stopAllPlayback = useCallback(() => {
    stateRef.current.token += 1;
    stateRef.current.playing = false;
    stateRef.current.paused = false;
    stateRef.current.between = false;
    stateRef.current.sequence = false;
    clearTimer(gapTimerRef);
    clearTimer(retryTimerRef);
    clearTimer(loadIndicatorTimerRef);
    clearTimer(stallTimerRef);
    killAudioElement();
    setAudioStatus(null);
    setPlaying(false);
    setPaused(false);
    setBetween(false);
  }, [clearTimer, killAudioElement]);

  // Reset when lessonNo changes + clean up on unmount
  useEffect(() => {
    stopAllPlayback();
    lastSceneRef.current = lesson.lines[0]?.s ?? 0;
    setIdx(0);
    setFresh(true);
    setStarted(false);
    setShadowPromptOn(false);
    setFinishOn(false);
    setAudioStatus(null);
    setSceneBanner(null);
    setSelectedChunk(null);

    return () => {
      stopAllPlayback();
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
    };
  }, [lesson, stopAllPlayback]);

  useEffect(() => {
    if (!initialLineTarget || initialLineTarget.lessonNo !== lessonNo) return;
    const { lineIdx } = initialLineTarget;
    if (lineIdx >= 0 && lineIdx < lesson.lines.length) {
      stopAllPlayback();
      setIdx(lineIdx);
      setFresh(false);
      setStarted(true);
      setShadowPromptOn(false);
      setFinishOn(false);
      setSelectedChunk(null);
    }
  }, [initialLineTarget, lessonNo, lesson.lines.length, stopAllPlayback]);

  const checkMuted = useCallback(
    (lineIdx: number, curMode = stateRef.current.mode, curRole = stateRef.current.role) => {
      if (curMode !== "role" || curRole === "both") return false;
      const line = lesson.lines[lineIdx];
      if (!line) return false;
      return (curRole === "yui") !== (line.w === "y");
    },
    [lesson.lines],
  );

  const playMp3Line = useCallback(
    (lineIdx: number, myToken: number, onFinish: () => void) => {
      const line = lesson.lines[lineIdx];
      if (!line) {
        onFinish();
        return;
      }

      const baseAudioSrc = `${baseUrl}${line.audio}`;
      const MAX_RETRIES = 2;
      let done = false;

      const clearLoadAndRetryTimers = () => {
        clearTimer(retryTimerRef);
        clearTimer(loadIndicatorTimerRef);
        clearTimer(stallTimerRef);
      };

      const fin = () => {
        if (done || myToken !== stateRef.current.token) return;
        done = true;
        clearLoadAndRetryTimers();
        setAudioStatus(null);
        onFinish();
      };

      const failHard = () => {
        if (done || myToken !== stateRef.current.token) return;
        done = true;
        clearLoadAndRetryTimers();
        killAudioElement();
        stateRef.current.playing = false;
        stateRef.current.paused = false;
        stateRef.current.between = false;
        stateRef.current.sequence = false;
        setPlaying(false);
        setPaused(false);
        setBetween(false);
        setAudioStatus({
          kind: "error",
          message: `Không tải được âm thanh câu ${lineIdx + 1}. Vui lòng kiểm tra kết nối và bấm Nghe lại.`,
        });
      };

      const startAttempt = (attempt: number) => {
        if (done || myToken !== stateRef.current.token) return;
        const el = audioRef.current;
        if (!el) {
          failHard();
          return;
        }

        clearLoadAndRetryTimers();
        killAudioElement();

        const scheduleRetry = () => {
          if (done || myToken !== stateRef.current.token) return;
          clearLoadAndRetryTimers();
          if (attempt < MAX_RETRIES) {
            const nextAttempt = attempt + 1;
            setAudioStatus({
              kind: "retrying",
              message: `Đang thử tải lại âm thanh (${nextAttempt}/${MAX_RETRIES})...`,
            });
            setTimer(
              retryTimerRef,
              () => startAttempt(nextAttempt),
              nextAttempt * 450,
            );
          } else {
            failHard();
          }
        };

        if (attempt === 0) {
          setAudioStatus(null);
          setTimer(
            loadIndicatorTimerRef,
            () => {
              if (!done && myToken === stateRef.current.token) {
                setAudioStatus({
                  kind: "loading",
                  message: "Đang tải âm thanh...",
                });
              }
            },
            220,
          );
        }

        // Guard stalled network requests so loading never hangs silently forever
        setTimer(stallTimerRef, scheduleRetry, 10000);

        const src = attempt === 0 ? baseAudioSrc : `${baseAudioSrc}?retry=${attempt}`;
        el.src = src;
        el.playbackRate = stateRef.current.speed;
        applyPreservesPitch(el);

        el.onwaiting = () => {
          if (done || myToken !== stateRef.current.token) return;
          setAudioStatus((prev) =>
            prev?.kind === "retrying"
              ? prev
              : { kind: "loading", message: "Đang tải âm thanh..." },
          );
        };
        el.oncanplay = () => {
          if (done || myToken !== stateRef.current.token) return;
          clearTimer(loadIndicatorTimerRef);
          clearTimer(stallTimerRef);
          applyPreservesPitch(el);
          el.playbackRate = stateRef.current.speed;
          setAudioStatus(null);
        };
        el.onplaying = () => {
          if (done || myToken !== stateRef.current.token) return;
          clearTimer(loadIndicatorTimerRef);
          clearTimer(stallTimerRef);
          applyPreservesPitch(el);
          el.playbackRate = stateRef.current.speed;
          setAudioStatus(null);
        };
        el.onended = () => fin();
        el.onerror = () => scheduleRetry();

        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch((err: unknown) => {
            if (done || myToken !== stateRef.current.token) return;
            const name = (err as { name?: string })?.name;
            if (name === "AbortError") return;
            if (name === "NotAllowedError") {
              clearLoadAndRetryTimers();
              stateRef.current.playing = false;
              stateRef.current.paused = false;
              setPlaying(false);
              setPaused(false);
              setAudioStatus({
                kind: "error",
                message: "Trình duyệt cần bạn bấm trực tiếp để phát âm thanh.",
              });
              return;
            }
            scheduleRetry();
          });
        }
      };

      startAttempt(0);
    },
    [applyPreservesPitch, baseUrl, clearTimer, killAudioElement, lesson.lines, setTimer],
  );

  const maybeShowSceneCard = useCallback(
    (lineIdx: number) => {
      const scIdx = lesson.lines[lineIdx]?.s ?? 0;
      if (scIdx === lastSceneRef.current) return;
      lastSceneRef.current = scIdx;
      const sc = lesson.scenes[scIdx];
      if (!sc) return;
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      setSceneBanner({
        key: `${lesson.no}-${scIdx}-${Date.now()}`,
        num: `CẢNH ${scIdx + 1}`,
        title: sc.t,
        jp: sc.jp,
      });
      bannerTimerRef.current = window.setTimeout(() => {
        setSceneBanner(null);
      }, 1700);
    },
    [lesson.lines, lesson.no, lesson.scenes],
  );

  const playFrom = useCallback(
    (startIdx: number) => {
      if (startIdx >= lesson.lines.length) {
        stopAllPlayback();
        setIdx(lesson.lines.length - 1);
        setFinishOn(true);
        return;
      }

      clearTimer(gapTimerRef);
      clearTimer(retryTimerRef);
      clearTimer(loadIndicatorTimerRef);
      clearTimer(stallTimerRef);
      killAudioElement();
      setAudioStatus(null);

      const myToken = ++stateRef.current.token;
      stateRef.current.idx = startIdx;
      stateRef.current.playing = true;
      stateRef.current.paused = false;
      stateRef.current.between = false;
      stateRef.current.sequence = true;

      setIdx(startIdx);
      setFinishOn(false);
      setPlaying(true);
      setPaused(false);
      setBetween(false);
      setFresh(false);
      setStarted(true);
      setShadowPromptOn(false);
      maybeShowSceneCard(startIdx);

      if (selectedChunk && selectedChunk.lineIdx !== startIdx) {
        setSelectedChunk(null);
      }

      if (checkMuted(startIdx)) {
        stateRef.current.between = true;
        setBetween(true);
        const lineDur = lesson.lines[startIdx]?.dur ?? 4;
        const waitMs =
          Math.max(1800, (lineDur * 1000) / stateRef.current.speed) +
          stateRef.current.gap * 1000;
        setTimer(
          gapTimerRef,
          () => {
            if (myToken === stateRef.current.token && stateRef.current.playing) {
              playFrom(startIdx + 1);
            }
          },
          waitMs,
        );
        return;
      }

      playMp3Line(startIdx, myToken, () => {
        if (myToken !== stateRef.current.token || !stateRef.current.playing) return;
        stateRef.current.between = true;
        setBetween(true);

        if (stateRef.current.mode === "shadow") {
          stateRef.current.playing = false;
          stateRef.current.paused = false;
          setPlaying(false);
          setPaused(false);
          setShadowPromptOn(true);
          return;
        }

        setTimer(
          gapTimerRef,
          () => {
            if (myToken === stateRef.current.token && stateRef.current.playing) {
              playFrom(startIdx + 1);
            }
          },
          stateRef.current.gap * 1000,
        );
      });
    },
    [
      checkMuted,
      clearTimer,
      killAudioElement,
      lesson.lines,
      maybeShowSceneCard,
      playMp3Line,
      selectedChunk,
      setTimer,
      stopAllPlayback,
    ],
  );

  const playSingle = useCallback(
    (lineIdx: number) => {
      stopAllPlayback();
      const clamped = Math.max(0, Math.min(lesson.lines.length - 1, lineIdx));
      const myToken = ++stateRef.current.token;
      stateRef.current.idx = clamped;
      stateRef.current.playing = true;
      stateRef.current.paused = false;
      stateRef.current.between = false;

      setIdx(clamped);
      setFinishOn(false);
      setShadowPromptOn(false);
      setPlaying(true);
      setPaused(false);
      setBetween(false);
      setFresh(false);
      setStarted(true);
      maybeShowSceneCard(clamped);

      playMp3Line(clamped, myToken, () => {
        if (myToken !== stateRef.current.token) return;
        stateRef.current.playing = false;
        stateRef.current.paused = false;
        stateRef.current.between = false;
        setPlaying(false);
        setPaused(false);
        setBetween(false);
        if (stateRef.current.mode === "shadow") {
          setShadowPromptOn(true);
        }
      });
    },
    [lesson.lines.length, maybeShowSceneCard, playMp3Line, stopAllPlayback],
  );

  const pausePlayback = useCallback(() => {
    if (!stateRef.current.playing || stateRef.current.paused) return;
    stateRef.current.paused = true;
    setPaused(true);
    suspendTimer(gapTimerRef);
    suspendTimer(stallTimerRef);
    audioRef.current?.pause();
  }, [suspendTimer]);

  const resumePlayback = useCallback(() => {
    if (!stateRef.current.paused) return;
    stateRef.current.paused = false;
    setPaused(false);
    resumeTimer(gapTimerRef);
    const el = audioRef.current;
    if (
      !stateRef.current.between &&
      !checkMuted(stateRef.current.idx) &&
      el &&
      el.src &&
      !el.ended
    ) {
      applyPreservesPitch(el);
      el.playbackRate = stateRef.current.speed;
      el.play().catch(() => undefined);
    }
  }, [applyPreservesPitch, checkMuted, resumeTimer]);

  const jumpTo = useCallback(
    (targetIdx: number, autoplay: boolean) => {
      const clamped = Math.max(0, Math.min(lesson.lines.length - 1, targetIdx));
      setFinishOn(false);
      setShadowPromptOn(false);
      if (selectedChunk && selectedChunk.lineIdx !== clamped) {
        setSelectedChunk(null);
      }
      if (autoplay) {
        playFrom(clamped);
      } else {
        stopAllPlayback();
        setIdx(clamped);
        maybeShowSceneCard(clamped);
      }
    },
    [lesson.lines.length, maybeShowSceneCard, playFrom, selectedChunk, stopAllPlayback],
  );

  const handleTogglePlay = useCallback(() => {
    if (stateRef.current.paused) {
      resumePlayback();
    } else if (stateRef.current.playing) {
      pausePlayback();
    } else {
      playFrom(stateRef.current.idx);
    }
  }, [pausePlayback, playFrom, resumePlayback]);

  const handleTranslateToggle = useCallback((nextShowVi: boolean) => {
    setShowVi(nextShowVi);
    try {
      localStorage.setItem("hoiThoaiDichViet", nextShowVi ? "on" : "off");
    } catch {
      // Ignore storage failure
    }
  }, []);

  const replayCurrentLine = useCallback(() => {
    if (stateRef.current.sequence && (stateRef.current.playing || stateRef.current.paused)) {
      playFrom(stateRef.current.idx);
    } else {
      playSingle(stateRef.current.idx);
    }
  }, [playFrom, playSingle]);

  // Keyboard shortcuts: Space (play/pause), ArrowRight (next), ArrowLeft (prev), R (hidden replay current line)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.isContentEditable || t.tagName === "SELECT" || t.tagName === "TEXTAREA") return;
      if (t.tagName === "INPUT" && (t as HTMLInputElement).type !== "range") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) handleTogglePlay();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        jumpTo(stateRef.current.idx + 1, stateRef.current.playing || stateRef.current.mode === "shadow");
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        jumpTo(stateRef.current.idx - 1, stateRef.current.playing);
      } else if (e.code === "KeyR" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (!e.repeat) replayCurrentLine();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleTogglePlay, jumpTo, replayCurrentLine]);

  const curLine = lesson.lines[idx] ?? lesson.lines[0];
  const curScene = lesson.scenes[curLine.s] ?? lesson.scenes[0];
  const hasFilmImages = FILM_IMAGE_SCENES.has(`${lesson.no}-${curLine.s + 1}`);
  const isLineMuted = checkMuted(idx);
  const chunks = useMemo(() => getLineChunks(lesson.no, idx, curLine), [lesson.no, idx, curLine]);
  const appLesson = useMemo(() => LESSONS.find((l) => l.no === lessonNo), [lessonNo]);
  const matchedChunkVocab = useMemo(() => {
    if (!selectedChunk || !appLesson) return [];
    return findVocabEntriesInChunk(selectedChunk.chunk.plain, appLesson);
  }, [selectedChunk, appLesson]);

  const handleSelectChunk = (chunk: ClickableChunk) => {
    if (playing && !paused) pausePlayback();
    setSelectedChunk({ lineIdx: idx, chunk });
    window.setTimeout(() => {
      explainRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 30);
  };

  const isBubbleBlankArea = (target: EventTarget | null) => {
    const el = target as HTMLElement | null;
    return !(el && typeof el.closest === "function" && el.closest("button.chunk"));
  };

  const handleBubbleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isBubbleBlankArea(e.target)) return;
    if (Date.now() - bubbleTouchHandledAtRef.current < 500) return;
    window.getSelection?.()?.removeAllRanges();
    replayCurrentLine();
  };

  const handleBubbleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isBubbleBlankArea(e.target) || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0]!;
    const now = Date.now();
    const prev = bubbleLastTapRef.current;
    if (now - prev.ts <= 400 && Math.hypot(t.clientX - prev.x, t.clientY - prev.y) <= 32) {
      bubbleLastTapRef.current = { ts: 0, x: 0, y: 0 };
      bubbleTouchHandledAtRef.current = now;
      if (e.cancelable) e.preventDefault();
      replayCurrentLine();
      return;
    }
    bubbleLastTapRef.current = { ts: now, x: t.clientX, y: t.clientY };
  };

  const handleSpeedChange = (val: number) => {
    setSpeed(val);
    stateRef.current.speed = val;
    if (audioRef.current) {
      applyPreservesPitch(audioRef.current);
      audioRef.current.playbackRate = val;
    }
  };

  const rootClass = [
    "dlg-player",
    hasFilmImages ? "film-mode" : "svg-mode",
    playing && !paused ? "playing" : "",
    between ? "between" : "",
    fresh ? "fresh" : "",
    !furiOn ? "no-furi" : "",
    !showVi ? "hide-vi" : "",
    hideText ? "hide-text" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const filmBgUrl = useMemo(() => {
    if (!hasFilmImages) return undefined;
    const rel = filmSceneAssetPath(baseUrl, lesson.no, curLine.s + 1);
    if (typeof window === "undefined") return `url("${rel}")`;
    return `url("${new URL(rel, window.location.href).href}")`;
  }, [baseUrl, curLine.s, hasFilmImages, lesson.no]);

  return (
    <div className={rootClass}>
      <audio ref={audioRef} preload="auto" playsInline />

      <p className="dlg-vocab-note">
        <span className="chk" aria-hidden="true">
          ✓
        </span>
        Hội thoại chứa từ vựng đã học của bài, kèm một số cách nói thực tế tự nhiên
      </p>

      {/* ============ STAGE (16:9 / 16:10 film frame) ============ */}
      <div
        ref={stageRef}
        className="dlg-stage"
        data-who={curLine.w}
        data-scene={curLine.s}
        style={filmBgUrl ? ({ "--film-bg": filmBgUrl } as React.CSSProperties) : undefined}
      >
        {hasFilmImages ? (
          <div className="dlg-film" aria-hidden="true">
            {[1, 2, 3, 4]
              .filter((sceneNum) => FILM_IMAGE_SCENES.has(`${lesson.no}-${sceneNum}`))
              .map((sceneNum) => (
                <img
                  key={`${lesson.no}-${sceneNum}`}
                  src={filmSceneAssetPath(baseUrl, lesson.no, sceneNum)}
                  alt=""
                  className={curLine.s === sceneNum - 1 ? "on" : undefined}
                />
              ))}
          </div>
        ) : (
          <SceneSvgStage
            scene={curScene}
            speaker={curLine.w}
            emo={curLine.emo}
            propInfo={lesson.props[idx] ?? null}
            onReplayCurrent={() => playSingle(idx)}
          />
        )}

        <span className="dlg-scene-chip">
          Cảnh {curLine.s + 1} · {curScene.t}
        </span>
        <span className="dlg-count-chip">
          Câu {idx + 1} / {lesson.lines.length}
        </span>

        {/* Dịch / Không dịch switch inside frame */}
        <div className="dlg-vi-switch" role="group" aria-label="Chế độ dịch hội thoại">
          <button
            type="button"
            data-vi="on"
            className={showVi ? "on" : undefined}
            aria-pressed={showVi}
            onClick={() => handleTranslateToggle(true)}
          >
            Dịch
          </button>
          <button
            type="button"
            data-vi="off"
            className={!showVi ? "on" : undefined}
            aria-pressed={!showVi}
            onClick={() => handleTranslateToggle(false)}
          >
            Không dịch
          </button>
        </div>

        {/* Compact top speaker bubble (~52%) */}
        <div
          key={`bubble-${lesson.no}-${idx}`}
          className={`dlg-bubble pop ${curLine.w === "y" ? "from-yui" : "from-ren"}${isLineMuted ? " muted" : ""}`}
          onDoubleClick={handleBubbleDoubleClick}
          onTouchEnd={handleBubbleTouchEnd}
        >
          <div className="who">
            <span>{curLine.w === "y" ? "ユイ YUI" : "レン REN"}</span>
            <span className="dlg-eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="line jp">
            {chunks.map((c) => {
              const isSel = selectedChunk?.lineIdx === idx && selectedChunk.chunk.key === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  className={`chunk jp${c.hot ? " hot" : ""}${isSel ? " sel" : ""}`}
                  aria-label={`Giải thích cụm ${c.plain}`}
                  onClick={() => handleSelectChunk(c)}
                  dangerouslySetInnerHTML={{ __html: c.html }}
                />
              );
            })}
          </div>
          <div className="vi">{curLine.vi}</div>
          <div className="muted-note">Tới lượt bạn nói câu này</div>
        </div>

        <div className={`dlg-shadow-note${shadowPromptOn ? " on" : ""}`}>
          Lặp lại đi!
        </div>

        {!started ? (
          <button
            type="button"
            className="dlg-start-hint"
            onClick={handleTogglePlay}
          >
            <Play size={16} fill="currentColor" aria-hidden="true" />
            Bấm phát để bắt đầu
          </button>
        ) : null}

        {sceneBanner ? (
          <div key={sceneBanner.key} className="dlg-scene-card" aria-hidden="true">
            <span className="sc-num">{sceneBanner.num}</span>
            <span className="sc-title">{sceneBanner.title}</span>
            <span className="sc-jp jp">{sceneBanner.jp}</span>
          </div>
        ) : null}

        {finishOn ? (
          <div className="dlg-finish" role="dialog" aria-label="Hoàn thành hội thoại">
            <div className="dlg-fin-card">
              <div className="dlg-fin-flower" aria-hidden="true">
                ✿
              </div>
              <h2>Học xong {lesson.lines.length} câu!</h2>
              <p>
                Bài {lesson.no} · {lesson.title} — {lesson.sub}
              </p>
              <div className="dlg-fin-btns">
                <button
                  type="button"
                  className="dlg-btn-replay-all"
                  onClick={() => playFrom(0)}
                >
                  ↺ Nghe lại từ đầu
                </button>
                {lesson.no < 16 && onSelectLesson ? (
                  <button
                    type="button"
                    className="dlg-btn-replay-all"
                    style={{ background: "linear-gradient(120deg, #f2a93b, #e8930c)" }}
                    onClick={() => onSelectLesson(lesson.no + 1)}
                  >
                    Bài {lesson.no + 1} →
                  </button>
                ) : null}
                <button
                  type="button"
                  className="dlg-btn-fin-close"
                  onClick={() => setFinishOn(false)}
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* ============ CHUNK EXPLANATION PANEL ============ */}
      {selectedChunk ? (
        <div
          ref={explainRef}
          className="dlg-explain"
          role="region"
          aria-label="Giải thích từ và cụm"
        >
          <div className="dlg-exp-head">
            <span
              className="dlg-exp-jp jp"
              dangerouslySetInnerHTML={{ __html: selectedChunk.chunk.explain.d }}
            />
            <span className="dlg-exp-read">{selectedChunk.chunk.explain.r}</span>
            <button
              type="button"
              className="dlg-exp-close"
              aria-label="Đóng giải thích"
              onClick={() => setSelectedChunk(null)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="dlg-exp-mean">{selectedChunk.chunk.explain.v}</div>
          <div className="dlg-exp-grid">
            <div className="dlg-exp-item">
              <b>Ngữ pháp</b>
              <span>{selectedChunk.chunk.explain.g}</span>
            </div>
            <div className="dlg-exp-item">
              <b>Mẹo nhớ</b>
              <span>{selectedChunk.chunk.explain.t}</span>
            </div>
            <div className="dlg-exp-item">
              <b>Người Nhật dùng khi</b>
              <span>{selectedChunk.chunk.explain.u}</span>
            </div>
            <div className="dlg-exp-item">
              <b>Ví dụ khác</b>
              <span className="jp">{selectedChunk.chunk.explain.e}</span>
            </div>
          </div>
          {matchedChunkVocab.length > 0 ? (
            <div className="mt-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface2)]/70 p-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--teal)]">
                Tham chiếu từ trong bài học ({matchedChunkVocab.length})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {matchedChunkVocab.map((item) => {
                  const isSel = selectedVocabIds?.has(item.id) ?? false;
                  const kindLabel =
                    item.kind === "verb"
                      ? "Động từ"
                      : item.layer === "reference"
                        ? "Tham khảo"
                        : "Từ vựng lõi";
                  return (
                    <div
                      key={item.id}
                      className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs"
                    >
                      <span className="jp font-bold text-[var(--accent)]">{item.jp}</span>
                      <span className="text-[var(--dim)]">— {item.vi}</span>
                      <span className="rounded-full bg-[var(--surface2)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--teal)]">
                        {kindLabel}
                      </span>
                      {onToggleSelectedVocab ? (
                        <button
                          type="button"
                          aria-pressed={isSel}
                          onClick={() => onToggleSelectedVocab(item.id)}
                          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            isSel
                              ? "bg-[var(--teal)] text-white"
                              : "bg-[var(--surface2)] text-[var(--text)] hover:bg-[var(--border)]"
                          }`}
                        >
                          {isSel ? "Đã thêm" : "＋ Flashcard"}
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
          <button
            type="button"
            className="dlg-exp-replay"
            aria-label="Nghe lại câu này"
            onClick={() => playSingle(idx)}
          >
            <Volume2 size={16} aria-hidden="true" />
            Nghe lại câu này
          </button>
        </div>
      ) : null}

      {/* ============ TRANSPORT BAR ============ */}
      <div className="dlg-dock">
        <div className="dlg-transport">
          <button
            type="button"
            className="dlg-tbtn"
            aria-label="Câu trước"
            onClick={() => jumpTo(idx - 1, playing)}
          >
            <SkipBack size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="dlg-play-btn"
            aria-label={paused ? "Tiếp tục nói tiếp" : playing ? "Tạm dừng" : "Phát"}
            onClick={handleTogglePlay}
          >
            {playing && !paused ? (
              <Pause size={26} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={26} fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="dlg-tbtn"
            aria-label="Câu tiếp"
            onClick={() => jumpTo(idx + 1, playing || mode === "shadow")}
          >
            <SkipForward size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="dlg-tbtn"
            aria-label="Nghe lại câu này"
            title="Nghe lại câu này"
            onClick={() => playSingle(idx)}
          >
            <Volume2 size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ============ SCRIPT SUBTITLE LIST (BELOW FRAME, NO AUTO-SCROLL) ============ */}
      <div className="dlg-script" aria-label="Danh sách phụ đề">
        {lesson.lines.map((line, i) => {
          const isNewScene = i === 0 || lesson.lines[i - 1]?.s !== line.s;
          const sc = lesson.scenes[line.s];
          return (
            <React.Fragment key={`${lesson.no}-sl-${i}`}>
              {isNewScene && sc ? (
                <div className="dlg-sl-scene">
                  Cảnh {line.s + 1} · {sc.t}
                </div>
              ) : null}
              <button
                type="button"
                className={`dlg-sl-item${i === idx ? " now" : i < idx ? " done" : ""}`}
                aria-label={`Câu ${i + 1}`}
                onClick={() => {
                  setSelectedChunk(null);
                  jumpTo(i, true);
                  stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <span className={`dlg-sl-who ${line.w}`}>
                  {line.w === "y" ? "YUI" : "REN"}
                </span>
                <span>
                  <span
                    className="dlg-sl-jp jp"
                    dangerouslySetInnerHTML={{ __html: line.h }}
                  />
                  <span className="dlg-sl-vi">{line.vi}</span>
                </span>
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* ============ CONTROLS & MODES ============ */}
      <div className="dlg-controls">
        <div className="dlg-scene-nav" aria-label="Chọn cảnh">
          {lesson.scenes.map((sc, sIdx) => {
            const firstLine = lesson.lines.findIndex((l) => l.s === sIdx);
            const active = curLine.s === sIdx;
            return (
              <button
                key={sIdx}
                type="button"
                className={active ? "on" : undefined}
                aria-pressed={active}
                onClick={() => {
                  if (firstLine >= 0) jumpTo(firstLine, false);
                }}
              >
                <span className="sn-num">{sIdx + 1}</span>
                {sc.short ?? sc.t}
              </button>
            );
          })}
        </div>

        <div className="dlg-timeline" aria-label="Tiến trình từng câu">
          {lesson.lines.map((line, i) => (
            <button
              key={i}
              type="button"
              className={`${SCENE_BADGE_CLASSES[line.s] ?? "s1"}${i === idx ? " now" : i < idx ? " done" : ""}`}
              title={`Câu ${i + 1}: ${line.jp}`}
              aria-label={`Câu ${i + 1}`}
              onClick={() => jumpTo(i, playing)}
            />
          ))}
        </div>

        {audioStatus ? (
          <div
            className={`dlg-audio-note ${audioStatus.kind}`}
            role={audioStatus.kind === "error" ? "alert" : "status"}
          >
            <span>{audioStatus.message}</span>
            {audioStatus.kind === "error" ? (
              <button
                type="button"
                className="dlg-audio-retry-btn"
                onClick={replayCurrentLine}
              >
                <RotateCcw size={13} aria-hidden="true" />
                Nghe lại
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="dlg-mode-row">
          <div className="dlg-seg" role="group" aria-label="Chế độ phát">
            <button
              type="button"
              className={mode === "all" ? "on" : undefined}
              onClick={() => {
                setMode("all");
                stateRef.current.mode = "all";
                setShadowPromptOn(false);
                if (playing && !paused) playFrom(idx);
              }}
            >
              Nghe hết
            </button>
            <button
              type="button"
              className={mode === "shadow" ? "on" : undefined}
              onClick={() => {
                setMode("shadow");
                stateRef.current.mode = "shadow";
                setShadowPromptOn(false);
                if (playing && !paused) playFrom(idx);
              }}
            >
              Shadowing
            </button>
            <button
              type="button"
              className={mode === "role" ? "on" : undefined}
              onClick={() => {
                setMode("role");
                stateRef.current.mode = "role";
                setShadowPromptOn(false);
                if (playing && !paused) playFrom(idx);
              }}
            >
              Đóng vai
            </button>
          </div>

          {mode === "role" ? (
            <div className="dlg-seg role" role="group" aria-label="Chọn vai">
              <button
                type="button"
                className={role === "both" ? "on" : undefined}
                onClick={() => {
                  setRole("both");
                  stateRef.current.role = "both";
                  if (playing && !paused) playFrom(idx);
                }}
              >
                Nghe cả hai
              </button>
              <button
                type="button"
                className={role === "yui" ? "on" : undefined}
                onClick={() => {
                  setRole("yui");
                  stateRef.current.role = "yui";
                  if (playing && !paused) playFrom(idx);
                }}
              >
                Chỉ Yui
              </button>
              <button
                type="button"
                className={role === "ren" ? "on" : undefined}
                onClick={() => {
                  setRole("ren");
                  stateRef.current.role = "ren";
                  if (playing && !paused) playFrom(idx);
                }}
              >
                Chỉ Ren
              </button>
            </div>
          ) : null}
        </div>

        <div className="dlg-sliders">
          <div>
            <label htmlFor={`dlg-speed-${lesson.no}`}>
              Tốc độ{" "}
              <b>{`${speed.toFixed(2).replace(/0$/, "")}x`}</b>
            </label>
            <input
              id={`dlg-speed-${lesson.no}`}
              type="range"
              min={0.5}
              max={1.5}
              step={0.25}
              value={speed}
              onChange={(e) => handleSpeedChange(Number(e.target.value))}
            />
          </div>
          <div>
            <label htmlFor={`dlg-gap-${lesson.no}`}>
              Nghỉ giữa câu <b>{gap} giây</b>
            </label>
            <input
              id={`dlg-gap-${lesson.no}`}
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={gap}
              onChange={(e) => {
                const v = Number(e.target.value);
                setGap(v);
                stateRef.current.gap = v;
              }}
            />
          </div>
        </div>

        <div className="dlg-toggles">
          <button
            type="button"
            className={`dlg-tgl${furiOn ? " on" : ""}`}
            aria-pressed={furiOn}
            onClick={() => setFuriOn((v) => !v)}
          >
            Furigana
          </button>
          <button
            type="button"
            className={`dlg-tgl${showVi ? " on" : ""}`}
            aria-pressed={showVi}
            onClick={() => handleTranslateToggle(!showVi)}
          >
            Dịch Việt
          </button>
          <button
            type="button"
            className={`dlg-tgl${hideText ? " on" : ""}`}
            aria-pressed={hideText}
            onClick={() => setHideText((v) => !v)}
          >
            Ẩn chữ
          </button>
          <button
            type="button"
            className="dlg-tgl"
            onClick={() => jumpTo(0, false)}
            title="Về câu đầu"
          >
            <RotateCcw size={13} className="inline mr-1" aria-hidden="true" />
            Về đầu
          </button>
        </div>
      </div>
    </div>
  );
};
