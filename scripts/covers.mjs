import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
const names = ["memory", "guard", "fund", "token", "ice", "zero"];
const accents = [
  "#6ffad2",
  "#8bbfff",
  "#ffca6e",
  "#ffb463",
  "#5ddff4",
  "#da99ff",
];
const board = createCanvas(336, 156),
  g = board.getContext("2d");
g.scale(2, 2);
let seed = 25;
const rand = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
function box(x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}
function tile(x, y, a, c) {
  for (let j = 0; j < a.length; j++)
    for (let i = 0; i < a[j].length; i++) {
      const code = a[j][i];
      if (code !== " ")
        box(
          x + i * 2,
          y + j * 2,
          2,
          2,
          [null, c, "#e4fff9", "#0a1729", c + "80"][+code],
        );
    }
}
for (const [i, name] of names.entries()) {
  const c = accents[i],
    d = "#081626";
  const sky = g.createLinearGradient(0, 0, 0, 78);
  sky.addColorStop(0, d);
  sky.addColorStop(1, "#24435a");
  box(0, 0, 168, 78, sky);
  for (let n = 0; n < 82; n++) box(rand() * 168, rand() * 61, 1, 1, c + "78");
  const halo = g.createRadialGradient(84, 39, 1, 84, 39, 57);
  halo.addColorStop(0, c + "78");
  halo.addColorStop(1, c + "00");
  box(0, 0, 168, 78, halo);
  for (let x = 0; x < 168; x += 6) {
    const y = Math.round(41 + rand() * 25 + 12 * Math.sin(x / 50));
    box(x, y, 6, 78 - y, "#102536");
    box(x + 2, y + 3, 1, 3, c + "85");
  }
  for (let n = 0; n < 11; n++) {
    const x = rand() * 40,
      y = rand() * 62;
    box(x, y, rand() * 24 + 1, 1, c + "48");
    box(168 - x, y, rand() * 20, 1, c + "48");
  }
  if (i === 0) {
    for (let j = 0; j < 3; j++) {
      for (let k = -11; k < 12; k++) {
        const w = 29 - Math.abs(k) * 2;
        box(
          84 - w,
          49 - j * 12 + k,
          w * 2,
          1,
          k === 0 || Math.abs(k) === 11 ? c : d,
        );
        box(84 - w, 49 - j * 12 + k, 2, 1, c);
        box(82 + w, 49 - j * 12 + k, 2, 1, c);
      }
    }
    for (let x = 0; x < 4; x++) {
      box(74 + x * 6, 23 - x * 2, 4, 3, c);
      box(80 + x * 6, 26 - x * 2, 4, 3, c);
    }
  } else if (i === 1) {
    for (let y = 0; y < 46; y++) {
      const w = Math.min(21, 3 + 2 * y, Math.floor((47 - y) * 1.28));
      box(84 - w, 14 + y, w * 2, 1, c);
      if (y > 2 && y < 43) box(87 - w, 14 + y, w * 2 - 6, 1, d);
    }
    tile(
      74,
      25,
      [
        "   1111   ",
        "  1    1  ",
        "  1    1  ",
        "  1    1  ",
        "1111111111",
        "1222222221",
        "1222332221",
        "1222332221",
        "1222332221",
        "1111111111",
      ],
      c,
    );
  } else if (i === 2) {
    for (let k = 0; k < 8; k++) {
      const h = [6, 14, 11, 25, 21, 33, 27, 42][k];
      box(54 + k * 8, 57 - h, 5, h, c + "98");
      box(54 + k * 8, 57 - h, 5, 2, c);
    }
    for (let x = 0; x < 59; x++) {
      let y = 42 - x * 0.5 + 4 * Math.cos(x * 0.23);
      box(54 + x, y, 2, 2, "#fff4ce");
    }
  } else if (i === 3) {
    tile(
      66,
      10,
      [
        "        1         ",
        "        11        ",
        "       111        ",
        "      11111       ",
        "  1  111211   1   ",
        "  11 1122111 11   ",
        "  1111222211111   ",
        " 111122222111111  ",
        " 111222222221111  ",
        "11112222222221111 ",
        "11122223332222111 ",
        "11122223332222111 ",
        "11122223332222111 ",
        " 112222333222211  ",
        " 112222333222211  ",
        "  1122233322211   ",
        "   11222222211    ",
        "     1111111      ",
      ],
      c,
    );
    for (let j = 0; j < 3; j++) {
      box(68, 54 + j * 4, 32, 3, c);
      box(70, 54 + j * 4, 11, 1, "#fff3c1");
    }
  } else if (i === 4) {
    for (let y = 0; y < 50; y++) {
      const w = Math.round(Math.min(y * 0.88, (50 - y) * 0.8));
      box(84 - w, 12 + y, w * 2, 1, c);
      box(84, 12 + y, w, 1, "#217fa8");
      box(84 - w, 12 + y, 2, 1, "#e0ffff");
      box(84 + w, 12 + y, 2, 1, c);
      box(84, 12 + y, 2, 1, "#dbffff");
    }
    for (let k = 0; k < 5; k++) {
      box(48 + k * 4, 21 + k * 6, 21, 1, c);
      box(96 + k * 3, 29 + k * 6, 25, 1, "#baffff");
    }
  } else {
    for (let k = -1; k <= 1; k++) {
      g.save();
      g.translate(84 + 19 * k, 37 + 5 * Math.abs(k));
      g.rotate(0.32 * k);
      box(-13, -20, 26, 40, c);
      box(-11, -18, 22, 36, d);
      for (let y = -8; y <= 8; y++) {
        const w = 8 - Math.abs(y);
        box(-w, y, w * 2, 1, k ? c : "#fff0f7");
      }
      box(-9, -16, 3, 3, c);
      box(6, 13, 3, 3, c);
      g.restore();
    }
  }
  for (let j = 0; j < 3; j++) box(8 + j * 4, 8, 2, 2, j ? c + "80" : c);
  box(0, 75, 168, 3, d);
  box(0, 75, 168, 1, c);
  for (let j = 0; j < 75; j += 2) box(0, j, 168, 1, "#050e190d");
  writeFileSync("assets/" + name + ".png", board.toBuffer("image/png"));
}
