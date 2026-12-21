import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Check,
  CircleHelp,
  Maximize,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { type Lesson, type Update, type Work } from "./study";
import { type Scene, type Visual } from "./explainers";

// Reading pace for captions. Narration, when on, can hold a scene longer.
const sceneMs = (say: string) =>
  Math.max(5200, (say.split(/\s+/).length / 2.4) * 1000 + 1600);

const order = (i: number) => ({ "--i": i }) as CSSProperties;

// Devices ship several voices of very different quality. Prefer the
// high-quality ones (Premium, Enhanced, Natural, Google) over the small
// default voices, and skip Apple's novelty voices.
const novelty =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i;
function voiceScore(v: SpeechSynthesisVoice) {
  if (!v.lang.toLowerCase().startsWith("en") || novelty.test(v.name)) return -1;
  let score = 0;
  if (/premium/i.test(v.name)) score += 100;
  if (/enhanced/i.test(v.name)) score += 80;
  if (/natural|neural|online/i.test(v.name)) score += 70;
  if (/google/i.test(v.name)) score += 40;
  if (/siri/i.test(v.name)) score += 60;
  if (/compact|espeak/i.test(v.name)) score -= 50;
  if (!v.localService) score += 10;
  const lang = v.lang.replace("_", "-");
  if (lang === "en-IN") score += 15;
  else if (lang === "en-GB") score += 8;
  else if (lang === "en-US") score += 6;
  return score;
}
let chosen: SpeechSynthesisVoice | undefined;
function pickVoice() {
  if (chosen) return chosen;
  const ranked = window.speechSynthesis
    .getVoices()
    .filter((v) => voiceScore(v) >= 0)
    .sort((a, b) => voiceScore(b) - voiceScore(a));
  chosen = ranked[0];
  return chosen;
}

export function SceneFilm({
  lesson,
  scenes,
  progress,
  update,
}: {
  lesson: Lesson;
  scenes: Scene[];
  progress: Work;
  update: Update;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [sound, setSound] = useState(true);
  const [speech, setSpeech] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const last = scenes.length - 1;
  const scene = scenes[index];
  const total = Math.round(
    scenes.reduce((sum, s) => sum + sceneMs(s.say), 0) / 1000,
  );

  const [voiceName, setVoiceName] = useState("");
  useEffect(() => {
    setCanFull(!!document.fullscreenEnabled);
    if (!("speechSynthesis" in window)) return;
    setSpeech(true);
    const synth = window.speechSynthesis;
    // Voices load late on some browsers.
    const ready = () => {
      chosen = undefined;
      setVoiceName(pickVoice()?.name ?? "");
    };
    ready();
    synth.addEventListener("voiceschanged", ready);
    return () => {
      synth.removeEventListener("voiceschanged", ready);
      synth.cancel();
    };
  }, []);

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const go = useCallback(
    (next: number) => {
      const target = Math.max(0, Math.min(last, next));
      setIndex(target);
      setEnded(false);
      if (target > (progressRef.current.videoPosition ?? 0))
        update(lesson, { videoPosition: target });
    },
    [last, lesson, update],
  );
  const finish = useCallback(() => {
    setPlaying(false);
    setEnded(true);
    update(lesson, {
      videoCompletedAt: Date.now(),
      videoPosition: scenes.length,
    });
  }, [lesson, scenes.length, update]);

  const voiced = sound && speech;
  useEffect(() => {
    if (!playing) return;
    let alive = true;
    let timeDone = false;
    let spoken = !voiced;
    const advance = () => {
      if (!alive || !timeDone || !spoken) return;
      if (index < last) go(index + 1);
      else finish();
    };
    const ms = sceneMs(scene.say);
    const timer = setTimeout(() => {
      timeDone = true;
      advance();
    }, ms);
    // A voice can fail silently; never hold a scene forever.
    const safety = setTimeout(() => {
      spoken = true;
      advance();
    }, ms * 2.5);
    if (voiced) {
      const synth = window.speechSynthesis;
      synth.cancel();
      const line = new SpeechSynthesisUtterance(scene.say);
      const voice = pickVoice();
      if (voice) line.voice = voice;
      line.lang = voice?.lang ?? "en-IN";
      line.rate = 0.96;
      line.onend = line.onerror = () => {
        spoken = true;
        advance();
      };
      synth.speak(line);
    }
    return () => {
      alive = false;
      clearTimeout(timer);
      clearTimeout(safety);
      if (voiced) window.speechSynthesis.cancel();
    };
  }, [playing, index, voiced, scene.say, last, go, finish]);

  function play() {
    // iPhone Safari only speaks after a tap; an empty line inside the tap
    // unlocks the voice for the scenes that follow.
    if (voiced) window.speechSynthesis.speak(new SpeechSynthesisUtterance(""));
    if (ended) {
      setIndex(0);
      setEnded(false);
    }
    setStarted(true);
    setPlaying(true);
  }
  const toggle = () => (playing ? setPlaying(false) : play());
  const label = playing ? "Pause video" : ended ? "Replay video" : "Play video";

  return (
    <div
      className={
        "scene-film" + (playing ? "" : " paused") + (started ? "" : " idle")
      }
      ref={box}
      aria-roledescription="animated video"
      aria-label={lesson.title}
    >
      <div className="segments" aria-hidden>
        {scenes.map((s, i) => (
          <span
            key={i}
            className={i < index || ended ? "done" : i === index ? "now" : ""}
          >
            {i === index && !ended && started && (
              <i
                key={index}
                style={{ animationDuration: sceneMs(s.say) + "ms" }}
              />
            )}
          </span>
        ))}
      </div>
      <div className="scene-stage">
        <div className="scene" key={index}>
          <Picture visual={scene.visual} />
        </div>
        <button
          className="tap prev"
          aria-label="Previous scene"
          tabIndex={-1}
          onClick={() => go(index - 1)}
        />
        <button
          className="tap next"
          aria-label="Next scene"
          tabIndex={-1}
          onClick={() => (index < last ? go(index + 1) : finish())}
        />
        {!started && (
          <button className="scene-start" onClick={play}>
            <span>
              <Play size={26} fill="currentColor" />
            </span>
            Watch · {scenes.length} scenes · {Math.ceil(total / 10) * 10} sec
          </button>
        )}
        {ended && (
          <button className="scene-start" onClick={play}>
            <span>
              <RotateCcw size={24} />
            </span>
            Watch again
          </button>
        )}
      </div>
      <p className="scene-caption" aria-live={playing ? "polite" : "off"}>
        {scene.say}
      </p>
      <div className="controls">
        <button aria-label="Previous scene" onClick={() => go(index - 1)}>
          <SkipBack size={17} />
        </button>
        <button aria-label={label} onClick={toggle}>
          {playing ? (
            <Pause size={18} />
          ) : (
            <Play size={18} fill="currentColor" />
          )}
        </button>
        <button
          aria-label="Next scene"
          onClick={() => (index < last ? go(index + 1) : finish())}
        >
          <SkipForward size={17} />
        </button>
        <span className="scene-count">
          {index + 1} / {scenes.length}
        </span>
        {speech && (
          <button
            aria-label={sound ? "Turn narration off" : "Turn narration on"}
            title={
              sound
                ? "Narration on" + (voiceName ? " · " + voiceName : "")
                : "Narration off"
            }
            onClick={() => setSound((on) => !on)}
          >
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        )}
        {canFull && (
          <button
            aria-label="Toggle full screen"
            onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
              else void box.current?.requestFullscreen();
            }}
          >
            <Maximize size={17} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Picture({ visual: v }: { visual: Visual }): ReactNode {
  switch (v.kind) {
    case "title":
      return (
        <div className="v-title">
          <span className="kicker ex-in" style={order(0)}>
            {v.kicker}
          </span>
          <h3 className="ex-in" style={order(1)}>
            {v.big}
          </h3>
          {v.sub && (
            <p className="ex-in" style={order(3)}>
              {v.sub}
            </p>
          )}
        </div>
      );
    case "flow":
      return (
        <div className="v-flow">
          <div className="chain">
            {v.steps.map((step, i) => (
              <Fragment key={step}>
                <div className="node ex-in" style={order(i * 2)}>
                  <small>{i + 1}</small>
                  {step}
                </div>
                {i < v.steps.length - 1 && (
                  <span className="arrow ex-in" style={order(i * 2 + 1)}>
                    <ArrowRight size={20} />
                  </span>
                )}
              </Fragment>
            ))}
          </div>
          {v.note && (
            <p className="note ex-in" style={order(v.steps.length * 2)}>
              {v.note}
            </p>
          )}
        </div>
      );
    case "stack":
      return (
        <ol className="v-stack">
          {v.levels.map(([name, detail], i) => (
            <li className="ex-in" style={order(i * 1.5)} key={name}>
              <b>{name}</b>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
      );
    case "split":
      return (
        <div className={"v-split " + (v.tone ?? "even")}>
          {[v.left, v.right].map(([head, items], side) => (
            <div className="col ex-in" style={order(side * 2.5)} key={head}>
              <h4>{head}</h4>
              {items.map((item, i) => (
                <p
                  className="ex-in"
                  style={order(side * 2.5 + 1 + i * 0.6)}
                  key={item}
                >
                  {item}
                </p>
              ))}
            </div>
          ))}
        </div>
      );
    case "chat":
      return (
        <div className="v-chat">
          {v.messages.map(([who, text], i) => (
            <p
              className={"bubble " + who + " ex-in"}
              style={order(i * 2)}
              key={i}
            >
              {text}
            </p>
          ))}
          {v.verdict && (
            <span
              className="verdict ex-in"
              style={order(v.messages.length * 2)}
            >
              {v.verdict}
            </span>
          )}
        </div>
      );
    case "checks":
      return (
        <div className="v-checks">
          {v.items.map(([text, ok], i) => (
            <p className="ex-in" style={order(i * 1.4)} key={text}>
              <span
                className={"mark " + (ok === null ? "open" : ok ? "yes" : "no")}
              >
                {ok === null ? (
                  <CircleHelp size={17} />
                ) : ok ? (
                  <Check size={17} />
                ) : (
                  <X size={17} />
                )}
              </span>
              {text}
            </p>
          ))}
          <span
            className="verdict ex-in"
            style={order(v.items.length * 1.4 + 0.6)}
          >
            {v.verdict}
          </span>
        </div>
      );
    case "bars": {
      const max = Math.max(...v.bars.map(([, n]) => n));
      return (
        <div className="v-bars">
          {v.bars.map(([name, n], i) => (
            <div className="bar ex-in" style={order(i * 1.6)} key={name}>
              <span className="name">{name}</span>
              <span className="track">
                <i
                  className="grow"
                  style={{
                    ...order(i * 1.6 + 0.4),
                    width: (n / max) * 100 + "%",
                  }}
                />
              </span>
              <b>
                {n} {v.unit}
              </b>
            </div>
          ))}
          {v.note && (
            <p className="note ex-in" style={order(v.bars.length * 1.6 + 1)}>
              {v.note}
            </p>
          )}
        </div>
      );
    }
    case "scatter": {
      const points = Array.from({ length: 14 }, (_, i) => {
        const x = 30 + i * 18;
        const base = v.trend === "down" ? 30 + i * 8.5 : 150 - i * 8.5;
        const jitter = ((i * 37) % 11) * 3.4 - 17;
        return [x, base + jitter] as const;
      });
      const [y1, y2] = v.trend === "down" ? [32, 145] : [148, 35];
      return (
        <svg
          className="v-plot"
          viewBox="0 0 300 190"
          role="img"
          aria-label={v.y + " against " + v.x}
        >
          <line className="axis" x1="18" y1="170" x2="292" y2="170" />
          <line className="axis" x1="18" y1="10" x2="18" y2="170" />
          {points.map(([x, y], i) => (
            <circle
              className="pop"
              style={order(i * 0.35)}
              key={i}
              cx={x}
              cy={y}
              r="5"
            />
          ))}
          <line
            className="trend draw"
            style={order(6)}
            x1="28"
            y1={y1}
            x2="270"
            y2={y2}
          />
          <text x="155" y="187" textAnchor="middle">
            {v.x} →
          </text>
          <text x="10" y="90" textAnchor="middle" transform="rotate(-90 10 90)">
            {v.y} →
          </text>
        </svg>
      );
    }
    case "dots": {
      const top = Math.max(...v.values) * 1.08;
      const at = (n: number) => 20 + (n / top) * 260;
      const seen: Record<number, number> = {};
      return (
        <svg
          className="v-plot"
          viewBox="0 0 300 170"
          role="img"
          aria-label="Dot plot"
        >
          <line className="axis" x1="16" y1="120" x2="290" y2="120" />
          {[0, 10, 20, 30]
            .filter((t) => t <= top)
            .map((t) => (
              <text key={t} x={at(t)} y="138" textAnchor="middle">
                {t}
              </text>
            ))}
          <text x="290" y="158" textAnchor="end">
            {v.unit}
          </text>
          {v.values.map((n, i) => {
            const stack = (seen[n] = (seen[n] ?? 0) + 1);
            return (
              <circle
                key={i}
                className="pop"
                style={order(i * 0.6)}
                cx={at(n)}
                cy={120 - stack * 13}
                r="6"
              />
            );
          })}
          {v.marks.map(([name, n], i) => (
            <g className="ex-in" style={order(4 + i * 2)} key={name}>
              <line
                className="mark-line"
                x1={at(n)}
                y1="28"
                x2={at(n)}
                y2="120"
              />
              <text
                className="mark-text"
                x={at(n)}
                y={i % 2 ? 18 : 22}
                textAnchor={i % 2 ? "start" : "end"}
                dx={i % 2 ? 4 : -4}
              >
                {name}
              </text>
            </g>
          ))}
        </svg>
      );
    }
    case "scale":
      return (
        <div className={"v-scale tilt" + v.tilt}>
          <svg viewBox="0 0 300 130" aria-hidden>
            <path className="post" d="M150 46 L150 118 M118 120 L182 120" />
            <g className="beam">
              <line x1="40" y1="46" x2="260" y2="46" />
              <circle cx="150" cy="46" r="6" />
              <path d="M40 46 L24 82 L56 82 Z M260 46 L244 82 L276 82 Z" />
            </g>
          </svg>
          <div className="pans">
            <span className="ex-in" style={order(0.5)}>
              {v.left}
            </span>
            <span className="ex-in" style={order(1.5)}>
              {v.right}
            </span>
          </div>
        </div>
      );
    case "cards":
      return (
        <div className={"v-cards n" + v.items.length}>
          {v.items.map(([name, text], i) => (
            <div className="ex-in" style={order(i * 1.1)} key={name}>
              <b>{name}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
      );
    case "target":
      return (
        <figure className="v-target">
          <svg viewBox="0 0 100 100" role="img" aria-label={v.caption}>
            <circle className="ring" cx="50" cy="50" r="44" />
            <circle className="ring" cx="50" cy="50" r="30" />
            <circle className="ring" cx="50" cy="50" r="16" />
            <circle className="eye" cx="50" cy="50" r="5" />
            {v.hits.map(([x, y], i) => (
              <circle
                className="pop"
                style={order(i * 0.5)}
                key={i}
                cx={x}
                cy={y}
                r="3"
              />
            ))}
          </svg>
          <figcaption className="ex-in" style={order(v.hits.length * 0.5 + 1)}>
            {v.caption}
          </figcaption>
        </figure>
      );
    case "interval": {
      const lo = Math.min(0, ...v.rows.map((r) => r[1])) - 1;
      const hi = Math.max(...v.rows.map((r) => r[3])) + 1;
      const at = (n: number) => ((n - lo) / (hi - lo)) * 100 + "%";
      return (
        <div className="v-interval">
          <div className="lane">
            <span className="zero" style={{ left: at(0) }}>
              <em>No difference</em>
            </span>
            {v.rows.map(([name, low, mid, high], i) => (
              <div className="row ex-in" style={order(i * 2)} key={name}>
                <span className="name">{name}</span>
                <span
                  className="range"
                  style={{
                    left: at(low),
                    width: `calc(${at(high)} - ${at(low)})`,
                  }}
                />
                <span className="point" style={{ left: at(mid) }} />
              </div>
            ))}
          </div>
          <p className="note">{v.unit}</p>
        </div>
      );
    }
  }
}
