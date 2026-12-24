// Deterministic rolling byte-mask encoder/decoder for the Protected DOM Book Reader.
// Keeps full chapter prose out of static HTML dumps and search indexes while decoding
// cleanly in memory inside the client reader.

function deriveMask(salt: string): Uint8Array {
  let hash = 0x811c9dc5;
  const bytes = new Uint8Array(64);
  for (let i = 0; i < 64; i += 1) {
    const ch = salt.charCodeAt(i % salt.length);
    hash ^= ch + i;
    hash = Math.imul(hash, 0x01000193) >>> 0;
    bytes[i] = (hash ^ (hash >>> 16)) & 0xff;
  }
  return bytes;
}

export function encodeChapterPayload(
  markdown: string,
  salt: string,
  chunkSize = 1024
): string[] {
  const utf8 = Buffer.from(markdown, "utf-8");
  const mask = deriveMask(salt);
  const masked = Buffer.alloc(utf8.length);
  for (let i = 0; i < utf8.length; i += 1) {
    const roll = (i * 31 + 17) & 0xff;
    masked[i] = utf8[i] ^ mask[i % mask.length] ^ roll;
  }
  const b64 = masked.toString("base64");
  const chunks: string[] = [];
  for (let i = 0; i < b64.length; i += chunkSize) {
    chunks.push(b64.slice(i, i + chunkSize));
  }
  return chunks;
}

export function decodeChapterPayload(chunks: string[], salt: string): string {
  const b64 = chunks.join("");
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  const mask = deriveMask(salt);
  for (let i = 0; i < binary.length; i += 1) {
    const roll = (i * 31 + 17) & 0xff;
    bytes[i] = binary.charCodeAt(i) ^ mask[i % mask.length] ^ roll;
  }
  return new TextDecoder("utf-8").decode(bytes);
}
