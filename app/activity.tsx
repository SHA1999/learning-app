import { useEffect, useRef, useState } from "react";
import { type Lesson, type Work, type Update } from "./study";
import {
  Landmark,
  Timer,
  Play,
  Pause,
  Maximize,
  Volume2,
  VolumeX,
} from "lucide-react";
import narration from "./narration.json";
import { explainers } from "./explainers";
import { SceneFilm } from "./explainer";

export function Activity({
  l,
  progress,
  update,
}: {
  l: Lesson;
  progress: Work;
  update: Update;
}) {
  const exercise = (kind: string, result: Record<string, number>) =>
    update(l, { exercise: { kind, result, completedAt: Date.now() } });
  const outlier = l.id === "mind-5" && (
    <Outlier record={(value) => exercise("outlier", { value })} />
  );
  const scenes = explainers[l.id];
  if (l.week !== 1)
    return (
      <>
        {scenes && (
          <figure>
            <SceneFilm
              lesson={l}
              scenes={scenes}
              progress={progress}
              update={update}
            />
            <details>
              <summary>Video transcript · {scenes.length} scenes</summary>
              <p>{scenes.map((s) => s.say).join(" ")}</p>
            </details>
          </figure>
        )}
        {outlier}
      </>
    );
  const law = l.subject === "law";
  return (
    <>
      <figure>
        <Explainer lesson={l} progress={progress} update={update} />
        <details>
          <summary>Video transcript · 30 sec</summary>
          <p>{narration[l.subject].join(" ")}</p>
        </details>
      </figure>
      {law ? (
        <Courts record={(level) => exercise("courts", { level })} />
      ) : (
        <Attention
          record={(hits, falseAlarms) =>
            exercise("attention", { hits, falseAlarms })
          }
        />
      )}
    </>
  );
}
function Explainer({
  lesson,
  progress,
  update,
}: {
  lesson: Lesson;
  progress: Work;
  update: Update;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [position, seek] = useState(0);
  const [error, fail] = useState(false);
  function toggle() {
    const v = ref.current!;
    if (v.paused) v.play().catch(() => fail(true));
    else v.pause();
  }
  const label = playing ? "Pause video" : "Play video";
  const soundLabel = muted ? "Unmute video" : "Mute video";
  return (
    <div className="film">
      <video
        ref={ref}
        playsInline
        preload="metadata"
        poster={lesson.subject + "-poster.webp"}
        src={lesson.subject + ".mp4"}
        aria-label={
          lesson.subject === "law"
            ? "Where does a case begin?"
            : "How do we measure attention?"
        }
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={(e) => {
          setPlaying(false);
          update(lesson, {
            videoPosition: Math.floor(e.currentTarget.currentTime),
          });
        }}
        onEnded={() =>
          update(lesson, { videoCompletedAt: Date.now(), videoPosition: 30 })
        }
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onError={() => fail(true)}
        onTimeUpdate={(e) => {
          const time = e.currentTarget.currentTime;
          seek(time);
          const checkpoint = Math.floor(time / 5) * 5;
          if (checkpoint > (progress.videoPosition ?? 0))
            update(lesson, { videoPosition: checkpoint });
        }}
      />
      {error ? (
        <p role="alert">Video unavailable. Expand the transcript below.</p>
      ) : (
        <div className="controls">
          <button aria-label={label} onClick={toggle}>
            {playing ? (
              <Pause size={18} />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>
          <input
            aria-label="Video position in seconds"
            type="range"
            min="0"
            max="30"
            step=".1"
            value={position}
            onChange={(e) => {
              ref.current!.currentTime = +e.target.value;
              seek(+e.target.value);
            }}
          />
          <span>0:{String(Math.floor(position)).padStart(2, "0")} / 0:30</span>
          <button
            aria-label={soundLabel}
            title={soundLabel}
            onClick={() => {
              const video = ref.current!;
              video.muted = !video.muted;
            }}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            aria-label="Toggle full screen"
            onClick={() => {
              const video = ref.current as
                | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
                | null;
              if (document.fullscreenElement) void document.exitFullscreen();
              else if (document.fullscreenEnabled)
                void video?.parentElement?.requestFullscreen();
              // iPhone Safari only lets the video element itself go full screen.
              else if (video?.webkitEnterFullscreen)
                video.webkitEnterFullscreen();
              else if (video) video.controls = true;
            }}
          >
            <Maximize size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
function Courts({ record }: { record: (level: number) => void }) {
  const [pick, select] = useState(0);
  const levels = [
    [
      "Trial court",
      "Which goods arrived? A trial court can hear the courier and examine the signed receipt.",
    ],
    [
      "High Court",
      "Was the correct legal test used? A High Court may review a decision where the law permits. It also has its own original powers.",
    ],
    [
      "Supreme Court",
      "Does an appeal meet the legal requirements? The Supreme Court can also grant special leave in appropriate cases under Article 136.",
    ],
  ];
  return (
    <div className="lab">
      <h3>Explore the courts</h3>
      <div className="court-btns">
        {levels.map(([level], i) => (
          <button
            aria-pressed={i === pick}
            onClick={() => {
              select(i);
              record(i);
            }}
            key={level}
          >
            <Landmark size={19} />
            {level}
          </button>
        ))}
      </div>
      <p aria-live="polite">{levels[pick][1]}</p>
    </div>
  );
}
function Attention({
  record,
}: {
  record: (hits: number, falseAlarms: number) => void;
}) {
  const [tick, advance] = useState(-1);
  const [hits, hit] = useState<number[]>([]);
  const trials = "OOQOOQOQOOQO";
  const live = tick >= 0 && tick < trials.length;
  useEffect(() => {
    if (!live) return;
    const timer = setTimeout(() => advance((n) => n + 1), 950);
    return () => clearTimeout(timer);
  }, [tick, live]);
  const score = hits.filter((i) => trials[i] === "Q").length;
  const recordRef = useRef(record);
  recordRef.current = record;
  useEffect(() => {
    if (tick === trials.length) recordRef.current(score, hits.length - score);
  }, [tick, score, hits.length, trials.length]);
  return (
    <div className="lab">
      <h3>Try a 12-letter task</h3>
      <p>
        Press the target button once whenever you see Q. Ignore O. This is a
        scoring demonstration, not an assessment.
      </p>
      {live ? (
        <>
          <div className="target" key={tick}>
            {trials[tick]}
            <small>{tick + 1} / 12</small>
          </div>
          <button
            className="primary"
            onClick={() =>
              hit((old) => (old.includes(tick) ? old : [...old, tick]))
            }
          >
            I see Q
          </button>
        </>
      ) : (
        <>
          {tick > 0 && (
            <p role="status">
              <b>
                {score} of 4 hits · {hits.length - score} false alarms.
              </b>{" "}
              Consider how reading speed or the input device could affect this
              score.
            </p>
          )}
          <button
            className="secondary"
            onClick={() => {
              advance(0);
              hit([]);
            }}
          >
            <Timer size={16} />
            {tick === -1 ? "Start exercise" : "Try again"}
          </button>
        </>
      )}
    </div>
  );
}
function Outlier({ record }: { record: (value: number) => void }) {
  const [value, set] = useState(30);
  return (
    <div className="lab">
      <h3>Move the longest reading time</h3>
      <p>Minutes · 4, 5, 5, 6, {value}</p>
      <input
        type="range"
        min={6}
        max={65}
        aria-label="Longest reading time"
        value={value}
        onChange={(e) => {
          const next = +e.target.value;
          set(next);
          record(next);
        }}
      />
      <div className="between">
        <b>Mean {((20 + value) / 5).toFixed(1)}</b>
        <b>Median 5</b>
        <b>Range {value - 4}</b>
      </div>
    </div>
  );
}
