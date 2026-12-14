import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('docs/film-assets-manifest.json', root), 'utf8'));
const referenceRegister = readFileSync(new URL('docs/ASSET_REFERENCE_REGISTER.md', root), 'utf8');
const knownReferences = new Set([...referenceRegister.matchAll(/^## ([a-z0-9-]+)$/gm)].map(match => match[1]));
const fail = message => { throw new Error(message); };
const unique = (values, name) => {
  if (new Set(values).size !== values.length) fail(`Duplicate ${name}`);
};
unique(manifest.assets.map(asset => asset.id), 'asset id');
unique(manifest.assets.map(asset => asset.src), 'asset path');
unique(manifest.groups.map(group => group.id), 'group id');
const indexedPaths = new Set(manifest.assets.map(asset => asset.src));
function checkPackagedFiles(directory = 'film-assets') {
  for (const entry of readdirSync(new URL(`public/${directory}/`, root), { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) checkPackagedFiles(path);
    else if (!indexedPaths.has(path)) fail(`Unregistered film asset: ${path}`);
  }
}
checkPackagedFiles();
const canonicalCharacters = new Set([...readFileSync(new URL('src/services/preloadedData.ts', root), 'utf8')
  .matchAll(/id:\s*'(canon-[^']+)'/g)].map(match => match[1]));
unique(manifest.assets.filter(asset => asset.category === 'character' && asset.role === 'primary' && asset.characterId)
  .map(asset => asset.characterId), 'primary character portrait');
const knownScenes = new Set(readdirSync(new URL('src/services/', root))
  .filter(name => name.endsWith('Data.ts'))
  .flatMap(name => [...readFileSync(new URL(`src/services/${name}`, root), 'utf8').matchAll(/id:\s*'(test-[^']+)'/g)].map(match => match[1])));

// PNGs are checked after decompression, including their real alpha values.
// This rejects an opaque checkerboard mistakenly delivered as transparency.
function inspectPng(bytes, id, allowOpaqueRgb = false) {
  if (!bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) fail(`${id}: invalid PNG`);
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
  const hasAlpha = bytes[25] === 6;
  if (bytes[24] !== 8 || bytes[28] !== 0 || (!hasAlpha && !(allowOpaqueRgb && bytes[25] === 2))) {
    fail(`${id}: expected an 8-bit, non-interlaced ${allowOpaqueRgb ? 'RGB or RGBA' : 'RGBA'} PNG`);
  }
  const bytesPerPixel = hasAlpha ? 4 : 3;
  const parts = [];
  for (let offset = 8; offset < bytes.length;) {
    const length = bytes.readUInt32BE(offset);
    if (offset + length + 12 > bytes.length) fail(`${id}: truncated PNG`);
    const type = bytes.toString('ascii', offset + 4, offset + 8);
    if (type === 'IDAT') parts.push(bytes.subarray(offset + 8, offset + 8 + length));
    offset += length + 12;
  }
  const raw = inflateSync(Buffer.concat(parts));
  const stride = width * bytesPerPixel;
  if (raw.length !== height * (stride + 1)) fail(`${id}: invalid pixel data`);
  let previous = Buffer.alloc(stride), transparent = 0, visible = 0;
  for (let y = 0; y < height; y++) {
    const offset = y * (stride + 1), filter = raw[offset];
    if (filter > 4) fail(`${id}: unsupported filter`);
    const row = Buffer.alloc(stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bytesPerPixel ? row[x - bytesPerPixel] : 0, b = previous[x], c = x >= bytesPerPixel ? previous[x - bytesPerPixel] : 0;
      const p = a + b - c;
      const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const predictor = filter === 0 ? 0 : filter === 1 ? a : filter === 2 ? b : filter === 3 ? Math.floor((a + b) / 2) : pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      row[x] = (raw[offset + 1 + x] + predictor) & 255;
      if (x % bytesPerPixel === bytesPerPixel - 1) {
        const alpha = hasAlpha ? row[x] : 255;
        if (alpha === 0) transparent++;
        if (alpha > 127) visible++;
      }
    }
    previous = row;
  }
  if (visible === 0) fail(`${id}: empty image`);
  return { width, height, transparent };
}

let bytesTotal = 0;
for (const asset of manifest.assets) {
  if (!/^film-assets\/[a-z0-9-]+\/[a-z0-9-]+\.png$/.test(asset.src)) fail(`${asset.id}: unsafe path`);
  const group = manifest.groups.find(item => item.id === asset.groupId);
  if (!group || group.filmId !== asset.filmId) fail(`${asset.id}: invalid group`);
  if (!asset.sceneIds.length || asset.sceneIds.some(id => !knownScenes.has(id) || !group.sceneIds.includes(id))) fail(`${asset.id}: invalid scene binding`);
  if (asset.referenceIds.some(id => !knownReferences.has(id))) fail(`${asset.id}: unknown visual reference`);
  if (asset.origin === 'generated' && !asset.referenceIds.length) fail(`${asset.id}: generated asset has no visual reference`);
  if (asset.characterId && (asset.category !== 'character' || !canonicalCharacters.has(asset.characterId))) fail(`${asset.id}: invalid canonical character`);
  const bytes = readFileSync(new URL(`public/${asset.src}`, root));
  if (createHash('sha256').update(bytes).digest('hex') !== asset.sha256) fail(`${asset.id}: SHA-256 mismatch`);
  const allowsOpaqueImage = ['environment', 'texture'].includes(asset.category);
  const png = inspectPng(bytes, asset.id, allowsOpaqueImage);
  if (png.width !== asset.width || png.height !== asset.height) fail(`${asset.id}: dimensions mismatch`);
  if (!allowsOpaqueImage && png.transparent === 0) fail(`${asset.id}: no transparent pixels`);
  bytesTotal += bytes.length;
}
for (const group of manifest.groups) {
  if (!manifest.assets.some(asset => asset.groupId === group.id)) fail(`${group.id}: empty group`);
  if (group.sceneIds.some(id => !knownScenes.has(id))) fail(`${group.id}: unknown scene`);
}
console.log(`Verified ${manifest.assets.length} PNGs, ${manifest.groups.length} groups, package coverage, dimensions, alpha, SHA-256, visual references, canonical portraits and scene bindings (${(bytesTotal / 1048576).toFixed(2)} MiB).`);
