// Optional build tool. Run with sharp and an H.264-enabled ffmpeg installed.
import sharp from "sharp";
import { spawn } from "node:child_process";
import { once } from "node:events";
const binary = process.env.FFMPEG_PATH || "ffmpeg";
const scenes = {
  law: [
    [
      "Where does a case begin?",
      "Start with the dispute. A shop denies receiving a parcel.",
      "Which court can consider the evidence?",
    ],
    [
      "1    Trial courts",
      "Check the type, location and value of the claim.",
      "A competent trial court can examine the delivery slip.",
    ],
    [
      "2    High Courts",
      "A High Court supervises its subordinate courts.",
      "Some appeals reach it through routes set by law.",
    ],
    [
      "3    Supreme Court",
      "India’s highest court can hear certain appeals.",
      "Losing a dispute does not guarantee a hearing here.",
    ],
    [
      "The route depends on the case",
      "These levels show a hierarchy. An actual appeal may have",
      "other stages or end earlier. Check the legal route first.",
    ],
  ],
  mind: [
    [
      "How do we measure attention?",
      "Imagine a student reading for ten minutes.",
      "What would count as evidence of attention?",
    ],
    [
      "1    Choose a construct",
      "Attention is an idea we want to investigate.",
      "It cannot be read directly from a stopwatch.",
    ],
    [
      "2    Specify a measure",
      "Count correct responses to 20 targets in ten minutes.",
      "Specify in advance what counts as correct.",
    ],
    [
      "3    Test the interpretation",
      "A low score could also reflect poor visibility.",
      "Try clearer targets and compare the results.",
    ],
    [
      "A score needs an argument",
      "Explain why the task reflects attention and what else",
      "could change the score. Then look for a second measure.",
    ],
  ],
};
const fps = 12;
for (const [name, slides] of Object.entries(scenes)) {
  const law = name === "law";
  const accent = law ? "#265acf" : "#7952b6";
  const movie = spawn(
    binary,
    [
      "-loglevel",
      "error",
      "-y",
      "-f",
      "image2pipe",
      "-r",
      String(fps),
      "-i",
      "pipe:0",
      "-i",
      "scripts/audio/" + name + ".m4a",
      "-map",
      "0:v:0",
      "-map",
      "1:a:0",
      "-c:a",
      "copy",
      "-c:v",
      "libx264",
      "-crf",
      "19",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "public/" + name + ".mp4",
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const done = once(movie, "exit");
  const labels = law
    ? ["Trial courts", "High Court", "Supreme Court"]
    : ["Attention", "Target score", "Visibility check"];
  const txt = (x, y, size, s, color = "#172845", weight = 500) =>
    `<text x="${x}" y="${y}" font-family="Arial" font-weight="${weight}" font-size="${size}" fill="${color}">${s}</text>`;
  for (let i = 0; i < slides.length * fps * 6; i++) {
    const t = i / fps,
      idx = Math.floor(t / 6),
      p = t % 6;
    const [title, one, two] = slides[idx];
    const graphic = labels
      .map((label, j) => {
        const on = idx === j + 1 || idx === 0 || idx === 4;
        const fg = on ? "white" : accent;
        const y =
          (law ? 260 - j * 49 : 211) -
          8 *
            Math.sin(Math.max(0, Math.min(1, (p - j * 0.24) * 0.7)) * Math.PI);
        return `<g transform="translate(${60 + j * 300} ${y})"><rect width="240" height="103" rx="15" fill="${on ? accent : "#fff"}"/>${txt(19, 34, 17, "0" + (j + 1), fg, 700)}${txt(19, 76, 26, label, fg, 700)}</g>`;
      })
      .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540"><rect width="960" height="540" fill="${law ? "#eaf3ff" : "#f4eeff"}"/>${txt(60, 56, 18, law ? "STUDIA     /     INDIAN LAW" : "STUDIA     /     MS PSYCHOLOGY", accent, 700)}${txt(849, 56, 18, idx + 1 + " / 5", accent, 700)}${txt(60, 115, 40, title, "#19294c", 700)}<path d="M160 ${law ? 309 : 260} L790 ${law ? 210 : 260}" stroke="${accent}" stroke-width="5" stroke-dasharray="8 8" stroke-dashoffset="${-t * 15}"/>${graphic}${txt(60, 438, 26, one)}${txt(60, 478, 26, two)}<rect y="531" width="${32 * t}" height="9" fill="${accent}"/></svg>`;
    const buf = await sharp(Buffer.from(svg)).png().toBuffer();
    if (i === 0)
      await sharp(buf)
        .webp()
        .toFile("public/" + name + "-poster.webp");
    if (!movie.stdin.write(buf)) await once(movie.stdin, "drain");
  }
  movie.stdin.end();
  if ((await done)[0]) throw Error("Encoding failed");
  console.log(name + " video ready");
}
