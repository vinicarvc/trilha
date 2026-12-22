// Gera public/nuvens.png: nuvens originais, sombreadas por pontilhado (matriz de Bayer).
// Uso: node docs/arte/nuvens.mjs
import { writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const L = 640, A = 230;
let semente = 11;
const sorteio = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const TONS = [[122, 164, 224], [168, 200, 240], [214, 230, 250], [255, 255, 255]];

// Cada nuvem é um monte de bolas apoiadas numa base, maiores no meio.
const bolas = [];
function nuvem(cx, base, largura, altura, n) {
  for (let i = 0; i < n; i++) {
    const t = sorteio() * 2 - 1;
    const teto = altura * (1 - t * t);
    const r = 7 + sorteio() * altura * 0.24 * (1.15 - Math.abs(t));
    bolas.push([cx + (t * largura) / 2, base - sorteio() * teto, r]);
  }
}
nuvem(505, 236, 330, 150, 90);
nuvem(235, 240, 300, 70, 60);
nuvem(40, 238, 220, 92, 50);
nuvem(330, 62, 84, 18, 14);
nuvem(110, 96, 60, 12, 10);

const pixels = Buffer.alloc((L * 4 + 1) * A);
for (let y = 0; y < A; y++) {
  for (let x = 0; x < L; x++) {
    let frente = -1, luz = 0, borda = 0;
    for (const [bx, by, r] of bolas) {
      let dx = x - bx;
      if (dx > L / 2) dx -= L; else if (dx < -L / 2) dx += L; // emenda sem costura
      const dy = y - by, d2 = dx * dx + dy * dy;
      if (d2 >= r * r) continue;
      const z = Math.sqrt(r * r - d2);
      borda = Math.max(borda, 1 - Math.sqrt(d2) / r);
      if (z + r * 0.4 > frente) {
        frente = z + r * 0.4;
        luz = (-0.5 * dx - 0.72 * dy + 0.48 * z) / r;
      }
    }
    const limiar = BAYER[(y % 4) * 4 + (x % 4)];
    if (borda * 7 <= limiar) continue;
    const tom = Math.min(3, Math.max(0, Math.floor((luz * 0.55 + 0.5) * 3 + limiar)));
    pixels.set([...TONS[tom], 255], y * (L * 4 + 1) + 1 + x * 4);
  }
}

function bloco(tipo, dados) {
  const corpo = Buffer.concat([Buffer.from(tipo), dados]);
  const saida = Buffer.alloc(corpo.length + 8);
  saida.writeUInt32BE(dados.length, 0);
  corpo.copy(saida, 4);
  saida.writeUInt32BE(crc32(corpo), corpo.length + 4);
  return saida;
}
const cabecalho = Buffer.alloc(13);
cabecalho.writeUInt32BE(L, 0);
cabecalho.writeUInt32BE(A, 4);
cabecalho.set([8, 6, 0, 0, 0], 8);
writeFileSync("public/nuvens.png", Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  bloco("IHDR", cabecalho), bloco("IDAT", deflateSync(pixels, { level: 9 })), bloco("IEND", Buffer.alloc(0)),
]));
