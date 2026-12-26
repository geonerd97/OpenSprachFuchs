"use strict";
/* ---------- Unpacking gzip without DecompressionStream ----------
   Backups are gzip-compressed (account.js). Safari has DecompressionStream only since iOS 16.4, and older iPhones and
   the iPod touch (iOS 15) could not open them. This is a plain inflate (RFC 1951) for exactly that case: canonical
   Huffman codes are read bit by bit (`count` codes per length, `symbol` in code order), which is fast enough for a save. */
const LEN_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEN_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DIST_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const CODE_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

function huffman(lengths) {
  const count = new Uint16Array(16), next = new Uint16Array(16), symbol = new Uint16Array(lengths.length);
  for (const l of lengths) count[l]++;
  count[0] = 0;
  for (let l = 1; l < 15; l++) next[l + 1] = next[l] + count[l];
  lengths.forEach((l, s) => { if (l) symbol[next[l]++] = s; });
  return { count, symbol };
}
/** Unpacks one gzip member without optional header fields, as CompressionStream writes it. Throws on broken data. */
function gunzip(src) {
  const bad = () => new Error("gzip");
  if (src.length < 18 || src[0] !== 0x1f || src[1] !== 0x8b || src[2] !== 8 || src[3] !== 0) throw bad();
  const end = src.length - 8; // CRC-32 and size follow; AES-GCM has already verified the bytes, so the size is check enough
  const size = new DataView(src.buffer, src.byteOffset).getUint32(end + 4, true);
  if (size > end * 1032) throw bad(); // more than deflate can pack
  const out = new Uint8Array(size);
  let pos = 10, bit = 0, n = 0;
  const bits = k => {
    let v = 0;
    for (let i = 0; i < k; i++) {
      if (pos >= end) throw bad();
      v |= ((src[pos] >> bit) & 1) << i;
      if (++bit === 8) { bit = 0; pos++; }
    }
    return v;
  };
  const decode = h => {
    let code = 0, first = 0, index = 0;
    for (let l = 1; l < 16; l++) {
      code |= bits(1);
      const c = h.count[l];
      if (code - c < first) return h.symbol[index + code - first];
      index += c; first = (first + c) << 1; code <<= 1;
    }
    throw bad();
  };
  const fixed = () => [huffman(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))), huffman(Array(30).fill(5))];
  const dynamic = () => {
    const nLit = bits(5) + 257, nDist = bits(5) + 1, nCode = bits(4) + 4, cl = Array(19).fill(0), lengths = [];
    for (let i = 0; i < nCode; i++) cl[CODE_ORDER[i]] = bits(3);
    const h = huffman(cl);
    while (lengths.length < nLit + nDist) {
      const s = decode(h);
      if (s < 16) { lengths.push(s); continue; }
      if (s === 16 && !lengths.length) throw bad();
      const value = s === 16 ? lengths[lengths.length - 1] : 0;
      for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k > 0; k--) lengths.push(value);
    }
    if (lengths.length > nLit + nDist) throw bad();
    return [huffman(lengths.slice(0, nLit)), huffman(lengths.slice(nLit))];
  };
  let last;
  do {
    last = bits(1);
    const type = bits(2);
    if (type === 3) throw bad();
    if (type === 0) {
      if (bit) { bit = 0; pos++; }
      const len = src[pos] | (src[pos + 1] << 8);
      pos += 4;
      if (pos + len > end || n + len > size) throw bad();
      out.set(src.subarray(pos, pos + len), n);
      pos += len; n += len;
      continue;
    }
    const [lit, dist] = type === 1 ? fixed() : dynamic();
    for (let s = decode(lit); s !== 256; s = decode(lit)) {
      if (s < 256) { if (n >= size) throw bad(); out[n++] = s; continue; }
      if (s > 285) throw bad();
      const len = LEN_BASE[s - 257] + bits(LEN_EXTRA[s - 257]), d = decode(dist);
      if (d > 29) throw bad();
      const back = DIST_BASE[d] + bits(DIST_EXTRA[d]);
      if (back > n || n + len > size) throw bad();
      for (let i = 0; i < len; i++, n++) out[n] = out[n - back]; // byte by byte: source and target may overlap
    }
  } while (!last);
  if (n !== size) throw bad();
  return out;
}
