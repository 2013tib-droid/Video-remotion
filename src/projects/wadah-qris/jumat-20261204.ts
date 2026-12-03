import type { IrisanPart, Vec2 } from '../../scenes/types';
import { seriesConfig } from '../../templates';
import { wadahQris } from './series';

/**
 * WadahQRIS · Jumat 4 Des 2026 — "Sedikit Bagimu, Berarti bagi Mereka". Reels 9:16, ±60 dtk, Edge TTS (id-ID-ArdiNeural).
 * Narasi: `npm run narasi -- wadahqris-jumat-20261204` · Periksa: `npm run pratinjau -- wadahqris-jumat-20261204`.
 *
 * DALIL (teks layar = ringkasan makna, bukan terjemahan lengkap):
 *   - Sebaik-baik hari yang matahari terbit padanya adalah hari Jumat — HR. Muslim no. 854 (Abu Hurairah r.a.).
 *   - Perumpamaan infak: sebutir benih → 7 tangkai → tiap tangkai 100 biji; "Allah melipatgandakan bagi siapa
 *     yang Dia kehendaki" — QS. Al-Baqarah: 261. Video TIDAK menyatakan sedekah Jumat otomatis berpahala 700×.
 *   - Sedekah tidaklah mengurangi harta — HR. Muslim no. 2588 (Abu Hurairah r.a.).
 * Ilustrasi manfaat (scene 5) = gambaran umum manfaat sedekah, bukan klaim penyaluran WadahQRIS.
 * Layar ponsel (scene 6) = layar sambut brand (logo resmi + nama + situs), bukan tampilan aplikasi / QR pembayaran.
 *
 * Satu tema per video → tema IslamicWarm dibuat gelap (deep emerald + emas + krem). Adegan "krem" di storyboard
 * (2, 4, 5, 6) memakai jendela/panel krem di dalam ilustrasi agar teks judul tetap terbaca.
 */

const C = {
  emerald: '#064E3B',
  deep: '#062E24',
  gold: '#D4AF37',
  softGold: '#E7C875',
  cream: '#FFF8E7',
  creamDeep: '#F3E6C4',
};

/* ---------- geometri kecil (dihitung sekali, deterministik) ---------- */
const rad = (d: number) => (d * Math.PI) / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;
/** Titik pada jarak `len` dari `o` ke arah sudut `deg` (0 = ke atas, + = ke kanan). */
const toward = (o: Vec2, deg: number, len: number): Vec2 => [r1(o[0] + len * Math.sin(rad(deg))), r1(o[1] - len * Math.cos(rad(deg)))];
/** Elips (bulir padi) yang diputar `deg` dengan pusat `c`. */
const ear = (c: Vec2, deg: number, rx: number, ry: number): Vec2[] =>
  Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    const s = Math.sin(rad(deg));
    const k = Math.cos(rad(deg));
    return [r1(c[0] + x * k - y * s), r1(c[1] + x * s + y * k)] as Vec2;
  });
/** Nyala api (tetes) berpusat di dasar `x,y`. */
const flame = (x: number, y: number, s = 1) =>
  `M ${x} ${y - 120 * s} C ${x + 52 * s} ${y - 60 * s}, ${x + 56 * s} ${y - 6 * s}, ${x} ${y} C ${x - 56 * s} ${y - 6 * s}, ${x - 52 * s} ${y - 60 * s}, ${x} ${y - 120 * s} Z`;
/** Bentuk lengkung mihrab: kaki di bawah, puncak runcing di atas. */
const arch = (x0: number, x1: number, yBottom: number, ySpring: number, yTop: number) => {
  const m = (x0 + x1) / 2;
  return `M ${x0} ${yBottom} L ${x0} ${ySpring} C ${x0} ${ySpring - (ySpring - yTop) * 0.62}, ${m - 40} ${yTop + 40}, ${m} ${yTop} C ${m + 40} ${yTop + 40}, ${x1} ${ySpring - (ySpring - yTop) * 0.62}, ${x1} ${ySpring} L ${x1} ${yBottom} Z`;
};
/**
 * Bingkai kamera irisan: letakkan bagian kanvas y0..y1 di layar antara bawah judul (`atas`, px basis 1080×1920)
 * dan atas subtitle (±1400 px), agar ilustrasi tidak menimpa judul. Kotak gambar irisan = 21–76 % tinggi layar.
 */
const bingkai = (atas: number, y0: number, y1: number, perbesar = 1) => {
  const bawah = 1400;
  const s = Math.min(1, (bawah - atas) / (y1 - y0)) * perbesar;
  const tengahKotak = 1920 * (0.21 + 0.55 / 2);
  return { center: [500, r1((y0 + y1) / 2 - ((atas + bawah) / 2 - tengahKotak) / s)] as Vec2, zoom: r1((s / 1.032) * 100) / 100 };
};

/** Muncul membesar dari titik `origin` saat `at`. */
const tumbuh = (at: string | number, duration = 0.8, from: number | Vec2 = 0.01): IrisanPart['motion'] => [
  { type: 'scale', to: from, at: 0, duration: 0.01 },
  { type: 'scale', to: 1, at, duration },
];

/* ---------- Scene 1 (hook): uang kecil → hati bagi orang lain ---------- */
const PUSAT: Vec2 = [500, 520];
const hati = (cx: number, cy: number, k: number) =>
  `M ${cx} ${cy - 60 * k} C ${cx - 40 * k} ${cy - 130 * k}, ${cx - 170 * k} ${cy - 100 * k}, ${cx - 150 * k} ${cy - 10 * k} C ${cx - 135 * k} ${cy + 60 * k}, ${cx - 40 * k} ${cy + 110 * k}, ${cx} ${cy + 150 * k} C ${cx + 40 * k} ${cy + 110 * k}, ${cx + 135 * k} ${cy + 60 * k}, ${cx + 150 * k} ${cy - 10 * k} C ${cx + 170 * k} ${cy - 100 * k}, ${cx + 40 * k} ${cy - 130 * k}, ${cx} ${cy - 60 * k} Z`;
const sosok = (x: number, y: number, k: number, fill: string, at: string, dur: number): IrisanPart => ({
  shape: 'group', hidden: true, showAt: at, origin: [x, y + 120 * k], motion: tumbuh(at, dur),
  children: [
    { shape: 'circle', x, y: y - 40 * k, r: 42 * k, fill, stroke: false, hatch: false },
    { shape: 'path', d: `M ${x - 70 * k} ${y + 120 * k} C ${x - 70 * k} ${y + 10 * k}, ${x + 70 * k} ${y + 10 * k}, ${x + 70 * k} ${y + 120 * k} Z`, fill, stroke: false, hatch: false },
  ],
});
const lingkar = (c: Vec2, r: number): Vec2[] => Array.from({ length: 16 }, (_, i) => toward(c, (i * 360) / 16, r));
const hookParts: IrisanPart[] = [
  // Cahaya lembut + sinar emas yang berputar pelan (gerak latar terus-menerus).
  { shape: 'circle', x: 500, y: 520, r: 520, fill: C.emerald, stroke: false, hatch: false, opacity: 0.35 },
  { shape: 'circle', x: 500, y: 520, r: 330, fill: C.gold, stroke: false, hatch: false, opacity: 0.1, origin: PUSAT,
    motion: [{ type: 'scale', to: 1.25, at: 'kecil', duration: 1.5 }, { type: 'fade', to: 0.2, at: 'berarti', duration: 0.6 }] },
  { id: 'sinar', shape: 'group', origin: PUSAT, motion: [{ type: 'spin', speed: 0.05 }],
    children: Array.from({ length: 12 }, (_, i): IrisanPart => ({
      shape: 'poly', points: [PUSAT, toward(PUSAT, i * 30 - 4, 640), toward(PUSAT, i * 30 + 4, 640)],
      fill: C.gold, stroke: false, hatch: false, opacity: 0.09,
    })) },
  // Butiran emas jatuh pelan.
  ...[
    [[130, -80], [190, 1080]],
    [[330, -160], [300, 1080]],
    [[690, -120], [720, 1080]],
    [[880, -60], [830, 1080]],
  ].map((path, i): IrisanPart => ({
    shape: 'flow', path: path as Vec2[], count: 5, size: 7 + (i % 2) * 3, speed: 0.18 + i * 0.03, fill: C.softGold, opacity: 0.55,
  })),
  // Koin emas melompat keluar dari balik uang saat "berpikir", melayang, lalu memudar saat "kecil".
  ...([[-330, -250], [320, -270], [-300, 240], [340, 230]] as Vec2[]).map((to, i): IrisanPart => ({
    shape: 'group', origin: PUSAT,
    motion: [
      { type: 'scale', to: 0.01, at: 0, duration: 0.01 },
      { type: 'scale', to: 1, at: 'berpikir', duration: 0.35 + i * 0.08 },
      { type: 'move', to, at: 'berpikir', duration: 0.5 + i * 0.08 },
      { type: 'fade', to: 0, at: 'kecil', duration: 0.5 },
      { type: 'bob', amount: 8, period: 1.6 + i * 0.25 },
    ],
    children: [
      { shape: 'circle', x: 500, y: 520, r: 46, fill: C.gold, stroke: '#B8892B', strokeWidth: 5, hatch: false, glow: true },
      { shape: 'circle', x: 500, y: 520, r: 30, fill: 'none', stroke: '#B8892B', strokeWidth: 3, hatch: false },
    ],
  })),
  // Uang kertas emas: masuk membesar, berbalik saat "uang", mengecil saat "kecil", lenyap saat "berarti".
  { id: 'uang', shape: 'group', origin: PUSAT, hideAt: 'berarti',
    motion: [
      { type: 'scale', to: 0.4, at: 0, duration: 0.01 },
      { type: 'scale', to: 1, at: 0.02, duration: 0.45 },
      { type: 'scale', to: [0.04, 1], at: 'uang', duration: 0.16 },
      { type: 'scale', to: 1, at: 1.86, duration: 0.18 },
      { type: 'scale', to: 0.24, at: 'kecil', duration: 0.9 },
      { type: 'move', to: [0, -40], at: 'kecil', duration: 0.9 },
      { type: 'bob', amount: 6, period: 2.2 },
    ],
    children: [
      { shape: 'rect', x: 90, y: 345, w: 820, h: 350, r: 30, fill: C.emerald, stroke: C.gold, strokeWidth: 8, hatch: false, glow: true },
      { shape: 'rect', x: 122, y: 377, w: 756, h: 286, r: 18, fill: 'none', stroke: C.softGold, strokeWidth: 3, hatch: false, opacity: 0.7 },
      { shape: 'circle', x: 190, y: 430, r: 34, fill: 'none', stroke: C.softGold, strokeWidth: 4, hatch: false, opacity: 0.7 },
      { shape: 'circle', x: 810, y: 610, r: 34, fill: 'none', stroke: C.softGold, strokeWidth: 4, hatch: false, opacity: 0.7 },
    ] },
  // Hati emas tumbuh dari uang saat "berarti", dikelilingi kilau.
  { id: 'hati', shape: 'path', d: hati(500, 480, 1.25), fill: C.gold, stroke: '#B8892B', strokeWidth: 5, hatch: false, glow: true,
    hidden: true, showAt: 'berarti', origin: [500, 500],
    motion: [...(tumbuh('berarti', 0.55) ?? []), { type: 'bob', amount: 5, period: 1.8 }] },
  { shape: 'path', d: hati(470, 440, 0.35), fill: C.cream, stroke: false, hatch: false, opacity: 0.55, hidden: true, showAt: 'berarti',
    origin: [500, 500], motion: [...(tumbuh('berarti', 0.55) ?? []), { type: 'bob', amount: 5, period: 1.8 }] },
  { shape: 'flow', path: lingkar([500, 500], 250), closed: true, count: 12, size: 9, speed: 0.12, fill: C.softGold, at: 'berarti' },
  // "Orang lain": tiga sosok muncul bergiliran mengelilingi hati.
  sosok(220, 800, 0.9, C.softGold, 'orang', 0.4),
  sosok(500, 830, 1.05, C.cream, 'orang', 0.6),
  sosok(780, 800, 0.9, C.softGold, 'orang', 0.8),
];

/* ---------- Scene 2: matahari terbit di balik masjid, dalam jendela mihrab ---------- */
const jumatParts: IrisanPart[] = [
  // Jendela: dari deep emerald berubah menjadi krem (transisi warna di dalam ilustrasi).
  { id: 'langit', shape: 'path', d: arch(170, 830, 940, 420, 70), fill: C.deep, stroke: C.gold, strokeWidth: 6, hatch: false,
    motion: [{ type: 'color', to: C.cream, at: 0.15, duration: 2.2 }] },
  // Cahaya berkembang perlahan.
  { id: 'halo', shape: 'circle', x: 500, y: 640, r: 300, fill: C.softGold, stroke: false, hatch: false, opacity: 0.0, origin: [500, 640],
    motion: [{ type: 'fade', to: 0.28, at: 0.6, duration: 2.5 }, { type: 'scale', to: 0.5, at: 0, duration: 0.01 }, { type: 'scale', to: 1.15, at: 0.6, duration: 6 }] },
  { id: 'matahari', shape: 'circle', x: 500, y: 830, r: 120, fill: C.gold, stroke: false, hatch: false, glow: true,
    motion: [{ type: 'move', to: [0, -250], at: 0.2, duration: 3.2 }] },
  // Garis cahaya (tergambar dari matahari).
  ...[-60, -35, -12, 12, 35, 60].map((deg, i): IrisanPart => ({
    shape: 'poly', points: [toward([500, 580], deg, 160), toward([500, 580], deg, 250)], closed: false,
    stroke: C.gold, strokeWidth: 8, opacity: 0, origin: [500, 580],
    motion: [{ type: 'fade', to: 0.75, at: 'matahari', duration: 0.8 + i * 0.08 }],
  })),
  // Siluet masjid minimalis.
  { id: 'masjid', shape: 'group', children: [
    { shape: 'rect', x: 330, y: 760, w: 340, h: 140, r: 6, fill: C.emerald, stroke: false, hatch: false },
    { shape: 'path', d: 'M 380 762 C 380 640, 620 640, 620 762 Z', fill: C.emerald, stroke: false, hatch: false },
    { shape: 'rect', x: 495, y: 630, w: 10, h: 36, fill: C.emerald, stroke: false, hatch: false },
    { shape: 'rect', x: 250, y: 600, w: 46, h: 300, r: 4, fill: C.emerald, stroke: false, hatch: false },
    { shape: 'poly', points: [[244, 602], [302, 602], [273, 540]], fill: C.emerald, stroke: false, hatch: false },
    { shape: 'rect', x: 704, y: 600, w: 46, h: 300, r: 4, fill: C.emerald, stroke: false, hatch: false },
    { shape: 'poly', points: [[698, 602], [756, 602], [727, 540]], fill: C.emerald, stroke: false, hatch: false },
    { shape: 'path', d: 'M 470 900 L 470 830 C 470 805, 530 805, 530 830 L 530 900 Z', fill: C.gold, stroke: false, hatch: false, opacity: 0.9 },
  ] },
  { id: 'tanah', shape: 'rect', x: 170, y: 895, w: 660, h: 45, fill: C.deep, stroke: false, hatch: false },
];

/* ---------- Scene 3 (hero): sebutir benih → 7 tangkai → tiap tangkai 100 biji ---------- */
const PANGKAL: Vec2 = [500, 560];
const SUDUT = [-66, -44, -22, 0, 22, 44, 66];
const ujung = SUDUT.map((d) => toward(PANGKAL, d, d === 0 ? 300 : 280 - Math.abs(d) * 0.6));
const benihParts: IrisanPart[] = [
  { id: 'cahaya', shape: 'circle', x: 500, y: 520, r: 420, fill: C.gold, stroke: false, hatch: false, opacity: 0, origin: [500, 520],
    motion: [{ type: 'fade', to: 0.16, at: 'seratus', duration: 1.2 }] },
  { id: 'tanah', shape: 'ellipse', x: 500, y: 925, rx: 330, ry: 48, fill: C.deep, stroke: false, hatch: false },
  // Batang utama tumbuh dari benih.
  { id: 'batang', shape: 'rect', x: 493, y: 560, w: 14, h: 345, r: 7, fill: C.softGold, stroke: false, hatch: false, origin: [500, 905],
    motion: tumbuh('menumbuhkan', 1.1, [1, 0.01]) },
  // Tujuh tangkai mengembang bergiliran.
  ...ujung.map((tip, i): IrisanPart => ({
    id: `tangkai${i}`, shape: 'poly', points: [PANGKAL, toward(PANGKAL, SUDUT[i] * 0.55, 120), tip], smooth: true, closed: false,
    stroke: C.softGold, strokeWidth: 9, origin: PANGKAL,
    motion: tumbuh('tujuh', 0.45 + i * 0.12),
  })),
  // Bulir (tiap tangkai) muncul saat "seratus", bergiliran, berisi butir.
  ...ujung.map((tip, i): IrisanPart => {
    const c = toward(tip, SUDUT[i], 46);
    return {
      id: `bulir${i}`, shape: 'group', origin: tip,
      motion: tumbuh('seratus', 0.4 + i * 0.1),
      children: [
        { shape: 'poly', points: ear(c, SUDUT[i] - 90, 58, 24), smooth: true, fill: C.gold, stroke: '#B8892B', strokeWidth: 3, hatch: false, glow: i === 3 },
        ...[-34, -12, 10, 32].flatMap((off) =>
          [-1, 1].map((side): IrisanPart => {
            const p = toward(c, SUDUT[i], off);
            const q = toward(p, SUDUT[i] + 90 * side, 30);
            return { shape: 'circle', x: q[0], y: q[1], r: 7, fill: C.softGold, stroke: false, hatch: false };
          }),
        ),
      ],
    };
  }),
  // Benih emas — muncul sejak awal, bernapas.
  { id: 'benih', shape: 'ellipse', x: 500, y: 905, rx: 30, ry: 42, fill: C.gold, stroke: '#B8892B', strokeWidth: 4, hatch: false, glow: true,
    origin: [500, 905], motion: [...(tumbuh(0.2, 0.6) ?? []), { type: 'bob', amount: 4, period: 2.4 }] },
];

/* ---------- Scene 4: pelita menyalakan pelita lain — nyalanya sendiri tidak berkurang ---------- */
const pelita = (id: string, x: number, y: number): IrisanPart[] => [
  { id: `${id}-badan`, shape: 'path', d: `M ${x - 130} ${y} C ${x - 120} ${y + 90}, ${x + 120} ${y + 90}, ${x + 130} ${y} Z`, fill: C.gold, stroke: '#B8892B', strokeWidth: 4, hatch: false },
  { shape: 'path', d: `M ${x + 110} ${y + 10} L ${x + 190} ${y - 18} L ${x + 186} ${y + 2} L ${x + 120} ${y + 34} Z`, fill: C.gold, stroke: '#B8892B', strokeWidth: 4, hatch: false },
  { shape: 'ellipse', x, y, rx: 130, ry: 18, fill: '#B8892B', stroke: false, hatch: false },
  { shape: 'rect', x: x - 60, y: y + 66, w: 120, h: 18, r: 9, fill: '#B8892B', stroke: false, hatch: false },
];
const pelitaParts: IrisanPart[] = [
  { id: 'panel', shape: 'rect', x: 80, y: 380, w: 840, h: 500, r: 48, fill: C.cream, stroke: C.gold, strokeWidth: 5, hatch: false },
  { shape: 'rect', x: 140, y: 790, w: 720, h: 4, fill: C.gold, stroke: false, hatch: false, opacity: 0.6 },
  ...pelita('a', 330, 640),
  ...pelita('b', 640, 690),
  // Nyala pelita A: menyala sejak awal dan TETAP sama besar.
  { id: 'api-a', shape: 'path', d: flame(520, 622, 1.25), fill: '#F2B33D', stroke: false, hatch: false, glow: true, origin: [520, 622],
    motion: [{ type: 'bob', amount: 3, period: 1.6 }] },
  { shape: 'path', d: flame(520, 618, 0.6), fill: C.cream, stroke: false, hatch: false, opacity: 0.9, motion: [{ type: 'bob', amount: 3, period: 1.6 }] },
  // Percik api berpindah A → B.
  { id: 'percik', shape: 'circle', x: 520, y: 520, r: 16, fill: '#F2B33D', stroke: false, hatch: false, glow: true, opacity: 0,
    motion: [{ type: 'fade', to: 1, at: 'Rasulullah', duration: 0.3 }, { type: 'move', to: [310, 130], at: 'Rasulullah', duration: 1.6 }, { type: 'fade', to: 0, at: 'sedekah', duration: 0.4 }] },
  // Nyala pelita B menyala.
  { id: 'api-b', shape: 'path', d: flame(830, 672, 1.25), fill: '#F2B33D', stroke: false, hatch: false, glow: true, origin: [830, 672],
    motion: [...(tumbuh('sedekah', 0.7) ?? []), { type: 'bob', amount: 3, period: 1.4 }] },
];

/* ---------- Scene 5: tiga gambaran manfaat, bergantian mengikuti narasi ---------- */
const manfaatParts: IrisanPart[] = [
  { id: 'panel', shape: 'rect', x: 80, y: 80, w: 840, h: 840, r: 48, fill: C.cream, stroke: C.gold, strokeWidth: 5, hatch: false },
  // Pembuka: sekeping koin emas disisihkan, jatuh lalu memudar.
  { id: 'koin', shape: 'group', origin: [500, 420], hideAt: 'makanan',
    motion: [...(tumbuh(0.2, 0.5) ?? []), { type: 'move', to: [0, 140], at: 'sisihkan', duration: 0.8 }],
    children: [
      { shape: 'circle', x: 500, y: 420, r: 110, fill: C.gold, stroke: '#B8892B', strokeWidth: 6, hatch: false, glow: true },
      { shape: 'circle', x: 500, y: 420, r: 76, fill: 'none', stroke: '#B8892B', strokeWidth: 5, hatch: false },
    ] },
  // A — makanan: mangkuk nasi + uap.
  { id: 'makanan', shape: 'group', hidden: true, showAt: 'makanan', hideAt: 'beban', origin: [500, 640], motion: tumbuh('makanan', 0.6, 0.6),
    children: [
      { shape: 'ellipse', x: 500, y: 560, rx: 190, ry: 70, fill: '#FFFDF7', stroke: '#E2D3AE', strokeWidth: 4, hatch: false },
      { shape: 'path', d: 'M 290 580 C 300 760, 700 760, 710 580 Z', fill: C.gold, stroke: '#B8892B', strokeWidth: 5, hatch: false },
      { shape: 'rect', x: 430, y: 735, w: 140, h: 26, r: 10, fill: '#B8892B', stroke: false, hatch: false },
      ...[420, 500, 580].map((x, i): IrisanPart => ({
        shape: 'poly', points: [[x, 470], [x - 22, 420], [x + 18, 370], [x - 10, 320]], smooth: true, closed: false,
        stroke: '#C9A64A', strokeWidth: 9, opacity: 0.7, motion: [{ type: 'bob', amount: 8, period: 1.8 + i * 0.3 }],
      })),
    ] },
  // B — saling membantu: dua sosok bergandengan, yang satu terangkat berdiri; hati muncul di atasnya.
  { id: 'tangan', shape: 'group', hidden: true, showAt: 'beban', hideAt: 'harapan',
    children: [
      { shape: 'path', d: 'M 260 840 C 260 600, 460 600, 460 840 Z', fill: C.emerald, stroke: false, hatch: false },
      { shape: 'circle', x: 360, y: 530, r: 70, fill: C.emerald, stroke: false, hatch: false },
      { id: 'yang-dibantu', shape: 'group', pos: [0, 90], motion: [{ type: 'move', to: [0, -90], at: 'beban', duration: 1.4 }],
        children: [
          { shape: 'path', d: 'M 540 840 C 540 620, 740 620, 740 840 Z', fill: C.gold, stroke: '#B8892B', strokeWidth: 4, hatch: false },
          { shape: 'circle', x: 640, y: 560, r: 64, fill: C.gold, stroke: '#B8892B', strokeWidth: 4, hatch: false },
          { shape: 'poly', points: [[565, 700], [500, 690], [435, 700]], smooth: true, closed: false, stroke: C.gold, strokeWidth: 30 },
        ] },
      { shape: 'rect', x: 120, y: 840, w: 760, h: 60, r: 12, fill: C.cream, stroke: false, hatch: false },
      { shape: 'rect', x: 140, y: 838, w: 720, h: 4, fill: C.gold, stroke: false, hatch: false, opacity: 0.6 },
      { shape: 'path', d: 'M 500 330 C 455 285, 395 330, 500 410 C 605 330, 545 285, 500 330 Z', fill: '#E0574F', stroke: false, hatch: false, glow: true,
        origin: [500, 370], motion: tumbuh('beban', 0.6) },
    ] },
  // C — harapan: matahari terbit + tunas tumbuh.
  { id: 'harapan', shape: 'group', hidden: true, showAt: 'harapan',
    children: [
      { shape: 'circle', x: 500, y: 700, r: 210, fill: C.softGold, stroke: false, hatch: false, opacity: 0.55, glow: true,
        motion: [{ type: 'move', to: [0, -90], at: 'harapan', duration: 2 }] },
      { shape: 'rect', x: 120, y: 720, w: 760, h: 180, r: 30, fill: C.emerald, stroke: false, hatch: false },
      { shape: 'group', origin: [500, 722], motion: tumbuh('menumbuhkan', 1.2, [1, 0.01]),
        children: [
          { shape: 'poly', points: [[500, 722], [494, 620], [504, 500]], smooth: true, closed: false, stroke: '#2F8F5B', strokeWidth: 16 },
          { shape: 'path', d: 'M 500 590 C 430 560, 380 500, 372 452 C 440 452, 500 500, 500 590 Z', fill: '#3FAE6E', stroke: false, hatch: false },
          { shape: 'path', d: 'M 504 520 C 570 492, 620 440, 628 392 C 560 392, 504 440, 504 520 Z', fill: '#3FAE6E', stroke: false, hatch: false },
        ] },
    ] },
];

const config = seriesConfig(
  wadahQris,
  {
    slug: 'Jumat-20261204',
    // Narasi adalah audio utama: tanpa musik latar.
    audio: false,
    // Pembuka tanpa logo; brand tampil di scene 6–7.
    watermark: false,
    legibility: 'mobile',
  },
  [
    // 01 — HOOK (irisan): uang Rp5.000 menghentak sejak frame 0 di atas sinar berputar + butiran emas jatuh; berbalik
    // saat "uang", mengecil jadi label saat "kecil", berubah jadi hati bercahaya saat "berarti", sosok muncul saat "orang".
    {
      type: 'irisan',
      latar: C.deep,
      camera: 'none',
      title: 'Kecil bagimu, berarti bagi mereka.',
      highlight: 'berarti bagi mereka.',
      size: [1000, 1000],
      parts: hookParts,
      shots: [{ ...bingkai(620, 60, 980), zoom: 0.95 }, { ...bingkai(620, 60, 980), at: 'kecil', duration: 1.6 }],
      stamp: { text: 'Rp5.000', color: C.gold, rotate: -3, target: [500, 520], at: 0, hideAt: 'kecil' },
      labels: [{ target: [500, 430], text: 'Rp5.000', at: 'kecil', hideAt: 'berarti', side: 'right' }],
      narration: 'Pernahkah kamu berpikir, uang yang kecil bagimu, mungkin sangat berarti bagi orang lain?',
      emphasis: ['sangat berarti'],
    },
    // 02 — HARI ISTIMEWA: jendela mihrab berubah dari emerald ke krem, matahari terbit di balik masjid, JUMAT menghentak.
    {
      type: 'irisan',
      transition: 'wipeUp',
      eyebrow: 'HR. Muslim No. 854',
      title: 'Sebaik-baik hari',
      highlight: 'Sebaik-baik',
      size: [1000, 1000],
      parts: jumatParts,
      shots: [bingkai(650, 60, 945, 1.05), { ...bingkai(650, 60, 945), at: 'Rasulullah', duration: 3 }],
      stamp: { text: 'JUMAT', color: C.gold, rotate: 0, target: [500, 330], at: 'Jumat' },
      narration: 'Hari ini adalah Jumat. Rasulullah bersabda, sebaik-baik hari yang matahari terbit padanya adalah hari Jumat.',
      emphasis: ['sebaik-baik hari'],
    },
    // 03 — PELIPAT GANDA (hero): benih → batang → 7 tangkai → bulir; cap "1 → 700".
    {
      type: 'irisan',
      // Crossfade lembut: iris (lingkaran gelap menutup jendela krem dalam ±4 frame) terasa seperti kedip.
      transition: 'fade',
      latar: C.emerald,
      eyebrow: 'QS. Al-Baqarah: 261',
      title: 'Allah melipatgandakan kebaikan.',
      highlight: 'melipatgandakan',
      size: [1000, 1000],
      parts: benihParts,
      shots: [{ ...bingkai(700, 700, 980, 1), zoom: 1.1 }, { ...bingkai(700, 230, 980), at: 'tujuh', duration: 1.6 }],
      labels: [
        { target: [500, 880], text: '1 benih', at: 'benih', hideAt: 'tujuh', side: 'right' },
        { target: ujung[6], text: '7 tangkai', at: 'tujuh', hideAt: 'biji', side: 'right' },
        { target: toward(ujung[1], SUDUT[1], 60), text: '100 biji / tangkai', at: 'seratus', hideAt: 'biji', side: 'right' },
      ],
      stamp: { text: '1 → 700', color: C.gold, rotate: -4, target: [500, 770], at: 'biji' },
      narration:
        'Allah mengumpamakan harta yang diinfakkan di jalan-Nya seperti sebutir benih yang menumbuhkan tujuh tangkai, masing-masing seratus biji.',
      emphasis: ['tujuh tangkai,', 'seratus biji.'],
    },
    // 04 — PENENANG: kutipan editorial; pelita menyalakan pelita lain tanpa nyalanya berkurang.
    {
      type: 'irisan',
      transition: 'slideLeft',
      eyebrow: 'HR. Muslim No. 2588',
      title: 'Sedekah tidaklah mengurangi harta.',
      highlight: 'tidaklah mengurangi',
      highlightStyle: 'underline',
      size: [1000, 1000],
      parts: pelitaParts,
      shots: [bingkai(740, 380, 880)],
      narration: 'Tak perlu takut kehilangan. Rasulullah bersabda, sedekah tidaklah mengurangi harta.',
      emphasis: ['tidaklah mengurangi harta.'],
    },
    // 05 — DAMPAK: koin disisihkan → makanan → tangan menolong → tunas & matahari; kartu berganti mengikuti narasi.
    {
      type: 'irisan',
      transition: 'pushCut',
      latar: C.emerald,
      eyebrow: 'Ilustrasi manfaat sedekah',
      title: 'Sedikit yang kita sisihkan',
      highlight: 'sisihkan',
      size: [1000, 1000],
      parts: manfaatParts,
      shots: [bingkai(890, 80, 920)],
      camera: 'none',
      cards: [
        { tag: '01', text: 'Meringankan lapar', color: C.gold, at: 'makanan', hideAt: 'beban' },
        { tag: '02', text: 'Meringankan beban', color: C.gold, at: 'beban', hideAt: 'harapan' },
        { tag: '03', text: 'Menumbuhkan harapan', color: C.gold, at: 'harapan' },
      ],
      narration: 'Sedikit yang kita sisihkan, bisa menjadi makanan bagi yang lapar, meringankan beban, dan menumbuhkan harapan.',
    },
    // 06 — SOLUSI: ponsel minimalis dengan layar sambut brand (logo resmi + situs). Tanpa QR/fitur/angka rekaan.
    {
      type: 'device',
      transition: 'zoom',
      background: 'pattern',
      camera: 'zoomOut',
      title: 'Berbagi kebaikan lebih mudah.',
      highlight: 'lebih mudah',
      screen: { kind: 'image', src: 'brands/wadahqris/layar-sambut.svg' },
      bullets: ['wadahqris.id'],
      narration: 'Kini, berbagi kebaikan bisa lebih mudah. Melalui WadahQRIS.id, kamu bisa memulai langkah kecil untuk berbagi.',
      emphasis: ['WadahQRIS.id,'],
    },
    // 07 — PENUTUP: judul dua tahap, lalu logo + situs; frame akhir ditahan ≥ 2 dtk.
    {
      type: 'cta',
      transition: 'fade',
      background: 'pattern',
      title: 'Jangan tunggu kaya untuk berbagi.',
      highlight: 'berbagi',
      subtitle: 'Mulai hari ini.',
      button: 'wadahqris.id',
      // Situs sudah di tombol: baris URL dikosongkan agar tidak ganda; footer "Jumat Berkah" sebagai lencana.
      url: '',
      badges: ['Jumat Berkah'],
      duration: 11,
      narration: 'Jangan menunggu kaya untuk berbagi. Mulailah dari yang kamu mampu. Selamat Jumat berkah.',
      emphasis: ['Jumat berkah.'],
    },
  ],
);

/** Palet: emerald #064E3B · deep green #062E24 · gold #D4AF37 · soft gold #E7C875 · cream #FFF8E7. */
export default {
  ...config,
  id: 'wadahqris-jumat-20261204',
  motion: { energy: 'normal' as const, sync: 'auto' as const },
  // Subtitle tetap; HUD brand dimatikan agar pembuka tanpa logo.
  overlay: { brand: false },
  // Edge TTS: Ardi (id-ID-ArdiNeural), tempo natural — tidak dipercepat.
  voice: config.voice ? { ...config.voice, rate: '+0%' } : undefined,
  themeOverrides: {
    mode: 'dark' as const,
    colors: {
      background: C.deep,
      backgroundAlt: C.emerald,
      surface: '#0B3D30',
      surfaceAlt: C.emerald,
      primary: C.gold,
      secondary: C.softGold,
      accent: C.softGold,
      text: C.cream,
      onPrimary: C.deep,
      muted: '#B9C9BE',
      border: '#1F5C4A',
      success: C.softGold,
      danger: '#E0574F',
      highlight: C.gold,
      onHighlight: C.deep,
    },
    gradient: `linear-gradient(120deg, ${C.softGold} 0%, ${C.gold} 55%, #B8892B 100%)`,
    shadow: { card: '0 14px 44px rgba(0,0,0,0.28)', elevated: '0 40px 120px rgba(212,175,55,0.22)' },
    background: { intensity: 0.3 },
  },
};
