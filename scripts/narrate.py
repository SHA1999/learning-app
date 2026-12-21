# Records the explainer narration in public/explain with Kokoro-82M (Apache-2.0).
# Usage: python scripts/narrate.py model.onnx voices.npz scenes.json public/explain af_heart [lesson-id]
# scenes.json maps each lesson id in app/explainers.ts to its list of "say" lines.
# Needs: pip install kokoro-onnx soundfile, and ffmpeg on PATH.
import json, re, subprocess, sys, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

model, voices, scenes_json, out_dir, voice = sys.argv[1:6]
only = sys.argv[6] if len(sys.argv) > 6 else None
out = pathlib.Path(out_dir); out.mkdir(parents=True, exist_ok=True)
tts = Kokoro(model, voices)
def speakable(t):
    t = t.replace("–", "-").replace("—", ", ").replace("’", "'")
    t = re.sub(r"\bIRAC\b", "I.R.A.C.", t)
    return t
data = json.load(open(scenes_json))
for lesson, lines in data.items():
    if only and lesson != only: continue
    for i, line in enumerate(lines):
        samples, rate = tts.create(speakable(line), voice=voice, speed=0.98, lang="en-us")
        pad = np.zeros(int(rate * 0.15), dtype=samples.dtype)
        wav = out / f"{lesson}-{i}.wav"
        sf.write(wav, np.concatenate([pad, samples, pad]), rate)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", str(out / f"{lesson}-{i}.mp3")], check=True)
        wav.unlink()
        print(lesson, i, round(len(samples) / rate, 1), "s", flush=True)
