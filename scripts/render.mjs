import { createCanvas } from "@napi-rs/canvas";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import { calendar, plan, key } from "./grid.mjs";
const source = "https://github.com/users/JadeeJacson/contributions";
const cal = process.argv.includes("--offline")
  ? JSON.parse(fs.readFileSync("assets/calendar.json"))
  : calendar(
      execFileSync(
        "curl",
        ["-fsSL", "--max-time", "30", "--retry", "3", source],
        { encoding: "utf8" },
      ),
    );
const { levels, counts, from, to } = cal;
const total = counts.reduce((sum, n) => sum + n, 0);
const peak = Math.max(1, ...counts);
// Keep quiet days visible even when one day accounts for most of the activity.
const heights = counts.map((n) =>
  n ? Math.round(8 + (42 * Math.log1p(n)) / Math.log1p(peak)) : 0,
);
const monthMarks = [];
for (let i = 0; i < counts.length; i++) {
  const date = new Date(Date.parse(from) + i * 86400000);
  if (date.getUTCDate() === 1) {
    monthMarks.push({
      x: 45 + 30 * Math.floor(i / 7),
      label: date
        .toLocaleString("en-US", { month: "short", timeZone: "UTC" })
        .toUpperCase(),
    });
  }
}
console.log(from, to, levels.filter(Boolean).length, "active days");
const bg = createCanvas(960, 440),
  canvas = createCanvas(960, 440),
  ctx = canvas.getContext("2d");
let g = bg.getContext("2d"),
  seed = 813;
const rn = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  R = Math.round,
  cl = (x) => Math.max(0, Math.min(1, x)),
  mix = (a, b, k) => a + (b - a) * cl(k),
  mint = "#6dffd1",
  ink = "#081421",
  gold = "#ffb865",
  white = "#e1fff6";
function b(x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(R(x), R(y), R(w), R(h));
}
function line(x, y, X, Y, c, w = 1) {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(X, Y);
  g.stroke();
}
function poly(a, c) {
  g.fillStyle = c;
  g.beginPath();
  for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]);
  g.closePath();
  g.fill();
}
function txt(x, y, s, c = white, z = 16) {
  g.font = "bold " + z + 'px "DejaVu Sans Mono"';
  g.fillStyle = c;
  g.fillText(s, R(x), R(y));
}
function halo(x, y, r, c) {
  let a = g.createRadialGradient(x, y, 0, x, y, r);
  a.addColorStop(0, c);
  a.addColorStop(1, c.slice(0, 7) + "00");
  b(x - r, y - r, 2 * r, 2 * r, a);
}
let sky = g.createLinearGradient(0, 0, 0, 400);
["#071322", "#10253e", "#24506b", "#193149", "#071622"].forEach((c, i) =>
  sky.addColorStop(i / 4, c),
);
b(0, 0, 960, 440, sky);
for (let i = 0; i < 188; i++)
  b(rn() * 960, rn() * 221, 2, 2, rn() < 0.2 ? "#a5e7f7" : "#43637b");
halo(805, 151, 162, "#ff855457");
for (let i = -55; i < 56; i++) {
  let r = 2 * R(Math.sqrt(56 * 56 - i * i) / 2);
  if (i < -12 || i % 9 > Math.floor((i + 12) / 15))
    b(
      805 - r,
      151 + i,
      r * 2,
      1,
      i < -12 ? "#ffdc93" : i < 21 ? "#ffb373" : "#ff8664",
    );
}
for (let i = 0; i < 31; i++) {
  let x = rn() * 960,
    y = 131 + rn() * 75;
  for (let j = 0; j < 4; j++)
    b(x + rn() * 60, y + rn() * 7, rn() * 64, 2, "#92d7ef23");
}
for (let k = 0; k < 3; k++)
  for (let x = 0; x < 960; x += 4) {
    let y =
      R(
        (215 +
          22 * k +
          17 * Math.sin(x * 0.021 + k * 2) +
          13 * Math.sin(x * 0.041 + k * 0.8) -
          28 * Math.cos(0.007 * x) +
          rn() * 4) /
          4,
      ) * 4;
    b(x, y, 4, 200, ["#275069", "#18374d", "#10263a"][k]);
  }
for (let i = 0; i < 86; i++) {
  let x = rn() * 960,
    h = rn() * 60 + 8 + 37 * Math.cos(0.014 * x),
    w = 10 + rn() * 21,
    y = 259 - h,
    c = i % 3 ? "#0c2033" : "#14304a";
  b(x, y, w, 150, c);
  b(x + 3, y - 5, w * 0.49, 7, c);
  if (rn() < 0.24) {
    b(x + 7, y - 26, 2, 25, c);
    b(x + 7, y - 26, 2, 2, "#ffa876");
  }
  for (let a = 4; a < w - 3; a += 6)
    for (let j = 5; j < h; j += 8)
      if (rn() < 0.31)
        b(x + a, y + j, 2, 3, rn() < 0.13 ? "#ffc588" : "#367288");
}
let shade = g.createLinearGradient(0, 185, 0, 397);
shade.addColorStop(0, "#08152100");
shade.addColorStop(1, "#071321");
b(0, 185, 960, 214, shade);
for (let x = -80; x < 1160; x += 34) line(x, 254, x - 116, 397, "#39788930");
for (let y = 254; y < 398; y += 17) line(0, y, 960, y, "#39788930");
const glyph = {
  G: [15, 16, 16, 23, 17, 17, 15],
  T: [31, 4, 4, 4, 4, 4, 4],
  Q: [14, 17, 17, 17, 21, 18, 13],
  U: [17, 17, 17, 17, 17, 17, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  A: [14, 17, 17, 31, 17, 17, 17],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  C: [15, 16, 16, 16, 16, 16, 15],
  S: [15, 16, 16, 14, 1, 1, 30],
  O: [14, 17, 17, 17, 17, 17, 14],
  N: [17, 25, 25, 21, 19, 19, 17],
};
function title(s, x, y, c) {
  for (let l of s) {
    if (l != " ")
      glyph[l].forEach((v, i) => {
        for (let j = 0; j < 5; j++)
          if (v & (16 >> j)) b(x + j * 6, y + i * 6, 6, 6, c);
      });
    x += l == " " ? 20 : 36;
  }
}
b(0, 0, 960, 32, "#081725");
b(0, 31, 960, 1, "#294a59");
[mint, "#2a8a88", "#245468"].forEach((c, i) => b(25 + i * 13, 13, 7, 7, c));

g = ctx;
const xy = ([x, y]) => [123 + x * 30 - y * 13, 244 + y * 17];
const cells = levels
  .map((z, i) => ({ x: Math.floor(i / 7), y: i % 7, z }))
  .sort((a, b) => a.y - b.y);
const { path, gate: F } = plan(levels),
  goal = path.at(-1);
const route = path.map((p) => {
  const [x, y] = xy(p);
  return [x, y - heights[key(p)]];
});
const colors = [
  ["#1a3948", "#102538", "#295467", "#34586a"],
  ["#24a59a", "#115565", "#146a6c", "#66f3cc"],
  ["#29cd9a", "#146579", "#178373", "#78ffb2"],
  ["#6ceaa5", "#196d71", "#1b9179", "#b3ffd7"],
  ["#caff9b", "#27917b", "#36ae8e", "#e6ffd5"],
];
function block(x, y, h, i) {
  let [top, side, front, edge] = colors[i];
  poly(
    [
      x - 7,
      y - 7 - h,
      x + 18,
      y - 7 - h,
      x + 18,
      y - 7,
      x + 7,
      y + 7,
      x - 18,
      y + 7,
      x - 18,
      y + 7 - h,
    ],
    side,
  );
  b(x - 18, y + 7 - h, 25, h, front);
  poly(
    [x - 18, y + 7 - h, x - 7, y - 7 - h, x + 18, y - 7 - h, x + 7, y + 7 - h],
    top,
  );
  b(x - 7, y - 7 - h, 25, 1, edge);
  if (i) {
    for (let row = 0; row * 6 + 10 < h; row++) {
      for (let col = 0; col < 4; col++) {
        const lit = (row * 13 + col * 7 + x + y) % 5 < 3;
        b(x - 15 + col * 5, y + 11 - h + row * 6, 3, 2, lit ? edge : "#104454");
      }
    }
  }
}
const bot = [
  "......aa......",
  "......aa......",
  "......k.......",
  "...kkkkkkkk...",
  "..kwwwwwwwwk..",
  ".kwwwwwwwwwsk.",
  ".kwkkkkkkkkwk.",
  "skwkmmkkmmkwks",
  "skwkmmkkmmkwks",
  ".kwkkkkkkkkwk.",
  "..kssssssssk..",
  "...aaaaaaao...",
  "..kswwwwwwsk..",
  "..kwskaakswk..",
  "...kssssssk...",
  "...kkk..kkk...",
];
function robot(x, y, t) {
  g.save();
  g.translate(R(x), R(y));
  halo(0, -21, 44, "#5cffe032");
  b(-14, 1, 28, 3, "#061724");
  g.translate(0, R(2 * Math.sin(t * 9)) - 5);
  b(-12, -15, 7, 10, "#ff9651");
  b(-22, -14, 12, 4, gold);
  b(-28, -12 + R(2 * Math.sin(t * 9)), 8, 4, "#ff8141");
  for (let i = 0; i < 2; i++) {
    let X = i ? 8 : -10;
    const h = 5 + 3 * Math.sin(t * 21 + i * 3);
    b(X, -1, 4, h, "#54cfff");
    b(X, -1, 4, 3, white);
  }
  bot.forEach((s, j) =>
    [...s].forEach((v, i) => {
      if (v != ".")
        b(
          i * 3 - 21,
          j * 3 - 48,
          3,
          3,
          {
            k: "#071724",
            w: white,
            s: "#80bacb",
            a: gold,
            m: mint,
            o: "#fb7432",
          }[v],
        );
    }),
  );
  g.restore();
}
function point(u) {
  let i = Math.floor(u),
    a = route[i],
    z = route[i + 1] || a;
  return a.map((v, j) => mix(v, z[j], u - i));
}
const L = path.length - 1,
  stages = [
    [0, "BOOT", "Loading terrain ..."],
    [1.4, "PLAN", "A* search  /  route found"],
    [2.6, "MOVE", "Follow route to gate"],
    [6.2, "BREAK", "Clear three blocks"],
    [9.2, "MOVE", "Gate open  /  find beacon"],
    [12.6, "DONE", "Beacon reached. Task complete!"],
  ];
function quest(t) {
  g.drawImage(bg, 0, 0);

  txt(80, 21, "jadee@jacson  ~  ./contribution-quest", "#acd4da", 14);
  txt(724, 21, from + "  /  " + to, "#b0cdd5", 14);
  title("AGENT QUEST", 40, 58, "#0b3541");
  title("AGENT QUEST", 40, 54, white);
  txt(
    41,
    126,
    total +
      " contributions  /  " +
      levels.filter(Boolean).length +
      " active days",
    mint,
    17,
  );
  for (let [x, y] of [
    [529, 64],
    [730, 99],
    [902, 72],
    [660, 139],
    [268, 165],
    [58, 195],
  ]) {
    let l = R(2 + 2 * Math.sin(t * 3 + x));
    b(x - l, y, l * 2 + 2, 2, "#abede4");
    b(x, y - l, 2, l * 2 + 2, "#abede4");
  }
  let stage = stages.filter((s) => s[0] <= t).at(-1),
    u =
      t < 6.2
        ? mix(0, F, (t - 2.6) / 3.6)
        : t < 9.2
          ? mix(F, F + 3, (t - 6.3) / 2.4)
          : mix(F + 3, L, (t - 9.2) / 3.4);
  for (let { x, y, z } of cells) {
    let [a, d] = xy([x, y]);
    let k = cl((t - 0.023 * x) / 0.72);
    block(a, d, 4 + R(heights[key([x, y])] * k), z);
  }
  for (const { x, label } of monthMarks) {
    b(x - 9, 360, 2, 15, "#458e94");
    txt(x - 2, 373, label, "#9ed9df", 14);
  }
  let [ex, ey] = route.at(-1);
  halo(ex, ey - 38, 52, "#ffc1684c");
  b(ex - 2, ey - 69, 4, 64, white);
  b(ex - 4, ey - 73, 8, 6, gold);
  for (let j = 0; j < 9; j++)
    b(
      ex + 2 + j * 3,
      ey - 65 + Math.sin(j * 0.6 + t * 4) * 2,
      3,
      16 - j * 0.8,
      t >= 12.6 ? mint : gold,
    );
  let count = R(cl((t - 1.35) / 1.22) * L);
  for (let i = 1; i <= count; i++) {
    let a = route[i - 1],
      d = route[i];
    g.setLineDash(i > u ? [6, 5] : []);
    line(a[0], a[1] - 4, d[0], d[1] - 4, i > u ? "#b3e9ff" : mint, 3);
    g.setLineDash([]);
    if (i <= u) b(d[0] - 2, d[1] - 6, 5, 5, mint);
  }
  let [x, y] = point(u);
  y -= 4;
  if (t < 1.4) y = xy(path[0])[1] - 4 - R(heights[key(path[0])] * cl(t / 0.72));
  if (t < 9.2) {
    let h = cl((9.2 - t) / 0.55);
    for (let j = 0; j < 3; j++) {
      let [a, d] = xy([17, 4 + j]);
      d -= heights[key([17, 4 + j])];
      b(a - 3, d - 4 - 24 * h, 6, 24 * h, "#ff8954");
      b(a - 6, d - 4 - 27 * h, 12, 4, gold);
    }
  }
  let hits = 0;
  for (let j = 0; j < 3; j++) {
    let a = route[F][0] + 18.75 + 37.5 * j,
      d = 174,
      dt = t - 6.8 - j;
    if (dt < 0 && t >= 1.4) {
      halo(a, d, 29, "#ff953736");
      b(a - 17, d - 9, 34, 18, "#923c35");
      b(a - 17, d - 9, 34, 14, "#ff8845");
      b(a - 16, d - 9, 32, 3, "#ffe194");
      b(a - 12, d - 3, 5, 4, gold);
    } else if (dt >= 0) {
      hits++;
      if (dt < 0.54) {
        g.globalAlpha = 1 - dt / 0.54;
        for (let i = 0; i < 12; i++)
          b(
            a + Math.cos(i * 2.4) * dt * 97,
            d + Math.sin(i * 2.4) * dt * 80 + dt * dt * 160,
            5,
            5,
            i % 2 ? gold : white,
          );
        g.globalAlpha = 1;
      }
    }
  }
  const lift = Math.max(...path.slice(F, F + 4).map((p) => heights[key(p)]));
  if (t >= 5.98 && t < 9.16) {
    b(x - 24, 267 - lift, 48, 8, "#2196ab");
    b(x - 24, 266 - lift, 48, 5, mint);
    b(x - 19, 266 - lift, 38, 2, white);
    for (let i = 5; i >= 0; i--) {
      let s = t - 6.3 - i * 0.018;
      if (s >= 0 && s <= 2.5) {
        let a = route[F][0] + 37.5 * s,
          d = 262 - lift - Math.min(s % 1, 1 - (s % 1)) * (158 - 2 * lift);
        g.globalAlpha = 1 - i * 0.16;
        halo(a, d, 15, "#ffcf7166");
        b(a - 4, d - 4, 8, 8, i ? gold : white);
        g.globalAlpha = 1;
      }
    }
  }
  robot(x, y, t);
  if (t >= 12.6) {
    halo(ex, ey - 34, 68, "#6affcd55");
    for (let i = 0; i < 32; i++) {
      let s = t - 12.6;
      b(
        ex + Math.sin(i * 3.6) * s * 60,
        ey - 42 - s * (36 + (i % 7) * 22) + 65 * s * s,
        4,
        4,
        i % 2 ? mint : gold,
      );
    }
  }
  b(0, 389, 960, 51, "#071421");
  b(0, 389, 960, 1, "#345364");
  txt(25, 420, "> " + stage[1], mint, 17);
  txt(130, 420, stage[2].slice(0, R((t - stage[0]) * 34)), white, 16);
  txt(660, 420, "BLOCKS " + hits + "/3", gold, 15);
  for (let i = 0; i < 18; i++)
    b(
      785 + i * 8,
      409,
      6,
      12,
      i < Math.floor(cl(t / 12.6) * 18) ? mint : "#204352",
    );
  for (let i = 0; i < 440; i += 4) b(0, i, 960, 1, "#00102011");
}
// Same skyline, cropped to a short terminal banner.
const banner = createCanvas(960, 256);
function boot(t) {
  g = banner.getContext("2d");
  g.drawImage(bg, 0, 0);
  txt(80, 21, "jadee@jacson  ~  ./boot", "#acd4da", 14);
  txt(825, 21, "[ ONLINE ]", mint, 15);
  for (let [x, y] of [
    [509, 62],
    [730, 79],
    [902, 72],
    [648, 139],
    [268, 165],
    [58, 195],
  ]) {
    let l = R(2 + 2 * Math.sin(t * 3 + x));
    b(x - l, y, l * 2 + 2, 2, "#abede4");
    b(x, y - l, 2, l * 2 + 2, "#abede4");
  }
  for (let k = 0; k < 2; k++) {
    const a = (t * 0.32 + k * 0.5) % 1;
    if (a < 0.45) {
      let x = 948 - 670 * a,
        y = 37 + 190 * a;
      line(x, y, x + 48, y - 14, "#97fcea77", 2);
      b(x, y, 4, 3, white);
    }
  }
  for (let x = 0; x < 960; x += 24) {
    b(x, 224, 23, 5, "#2b5965");
    b(x, 229, 23, 27, "#0c1b28");
    b(x + 2, 231, 15, 2, "#142f40");
  }
  for (let x = 20; x < 960; x += 145) {
    b(x, 202, 5, 22, "#071825");
    b(x, 201, 5, 3, mint);
  }
  b(0, 207, 960, 3, "#091827");
  let bx = R(mix(545, 687, t / 2.3));
  if (t > 8.3) bx = R(mix(687, 1005, (t - 8.3) / 1.7));
  g.save();
  g.translate(bx, 220 + Math.sin(t * 4) * 3);
  g.scale(1.55, 1.55);
  robot(0, 0, t);
  g.restore();
  title("JADEE JACSON", 40, 69, "#0b3541");
  title("JADEE JACSON", 40, 65, white);
  if (t % 1 < 0.62) b(461, 101, 23, 6, mint);
  const msg = "Independent Developer  /  AI Agents + Games";
  txt(
    41,
    147,
    t < 1.15
      ? "> booting" + ".".repeat(R(t * 3))
      : msg.slice(0, R((t - 1.15) * 30)),
    mint,
    18,
  );
  for (let i = 0; i < 256; i += 4) b(0, i, 960, 1, "#00102011");
}
// A global palette keeps the skyline stable across frames.
async function gif(name, surface, draw, frames, poster) {
  const out = "assets/" + name;
  const proc = spawn(
    "ffmpeg",
    [
      "-loglevel",
      "error",
      "-y",
      "-f",
      "rawvideo",
      "-pix_fmt",
      "rgba",
      "-s",
      "960x" + surface.height,
      "-r",
      "20",
      "-i",
      "pipe:0",
      "-filter_complex",
      "split[a][b];[a]palettegen=max_colors=192[p];[b][p]paletteuse=dither=none:diff_mode=rectangle",
      "-loop",
      "0",
      out + ".tmp.gif",
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const done = once(proc, "close");
  for (let i = 0; i < frames; i++) {
    draw(i / 20);
    if (i === poster)
      fs.writeFileSync(out + ".png", surface.toBuffer("image/png"));
    if (!proc.stdin.write(Buffer.from(surface.data())))
      await once(proc.stdin, "drain");
  }
  proc.stdin.end();
  if ((await done)[0] !== 0) throw Error("GIF encoding failed");
  fs.renameSync(out + ".tmp.gif", out + ".gif");
}
if (process.argv.includes("--all")) await gif("boot", banner, boot, 200, 92);
g = ctx;
await gif("quest", canvas, quest, 288, 134);
fs.writeFileSync("assets/calendar.json", JSON.stringify(cal, null, 2) + "\n");
