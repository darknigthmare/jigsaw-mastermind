import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('docs/film-assets-manifest.json', root), 'utf8'));
const content = `// Generated from docs/film-assets-manifest.json by scripts/sync-film-assets.mjs.
import type { FilmAsset, FilmAssetGroup } from '../types/filmAssets';
export type { FilmAsset, FilmAssetGroup, FilmId } from '../types/filmAssets';

export const FILM_ASSET_GROUPS: FilmAssetGroup[] = ${JSON.stringify(manifest.groups, null, 2)};

export const FILM_ASSETS: FilmAsset[] = ${JSON.stringify(manifest.assets, null, 2)};

export function getFilmAssetsForScene(testId: string): FilmAsset[] {
  return FILM_ASSETS.filter(asset => asset.sceneIds.includes(testId));
}

export function getCharacterPortrait(characterId: string): FilmAsset | undefined {
  return FILM_ASSETS.find(asset => asset.category === 'character' && asset.role === 'primary' && asset.characterId === characterId);
}
`;
const target = new URL('src/data/filmAssets.ts', root);
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== content) throw new Error('Film asset registry is out of sync. Run npm run assets:sync.');
  console.log('Film asset registry matches the production manifest.');
} else {
  writeFileSync(target, content);
  console.log(`Updated ${fileURLToPath(target)} (${manifest.assets.length} assets).`);
}
