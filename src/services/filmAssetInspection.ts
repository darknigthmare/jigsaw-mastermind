import { getFilmAssetsForScene } from '../data/filmAssets';

// Links open the film's visual dossier from an adapted room. They do not
// identify the illustrated puzzle console as a film prop or operate a device.
// IDs are explicit: assets from another scene/film must never be substituted.
const inspectionAssets: Record<string, Record<string, readonly string[]>> = {
  'test-s1-bathroom': {
    registre: ['saw-i-play-me-microcassette', 'saw-i-tape-recorder', 'saw-i-recorder-cassette-door', 'saw-i-bathroom-clock', 'saw-i-bathroom-phone'],
    dalles: ['saw-i-bathroom-empty-set', 'saw-i-toilet', 'saw-i-toilet-cistern-lid', 'saw-i-toilet-open-cistern', 'saw-i-bathtub', 'saw-i-sink', 'saw-i-urinal'],
    chaine: ['saw-i-gordon-hacksaw', 'saw-i-hacksaw-handle', 'saw-i-gordon-ankle-cuff', 'saw-i-gordon-padlock', 'saw-i-bathroom-chain-segment'],
    neon: ['saw-i-fluorescent-light'],
  },
  'test-s1-bear-trap': {
    console: ['rbt-assembled', 'rbt-timer', 'rbt-clock-face'],
    magnetophone: ['saw-i-tape-recorder', 'saw-i-crt-monitor', 'saw-i-billy-tricycle'],
    chaise: ['saw-i-amanda-portrait', 'rbt-headband', 'saw-i-billy-seated', 'saw-i-billy-tricycle-empty'],
  },
  'test-s1-drill-chair': {
    presse: ['drill-chair-collar', 'drill-chair-tip-left', 'drill-chair-tip-right'],
    etabli: ['saw-i-john-portrait', 'saw-i-tapp-portrait', 'saw-i-sing-portrait'],
  },
  'test-s1-shotgun-hallway': {
    tableau: ['saw-i-sing-portrait'],
  },
  'test-s1-zep-hostage': {
    transcriptions: ['saw-i-zep-portrait'],
    magnetophone: ['saw-i-tape-recorder'],
  },
  'test-s2-death-mask': {
    registre: ['death-mask-assembled', 'death-mask-shell-left', 'death-mask-shell-right'],
    porte: ['death-mask-harness'],
  },
};

export function getFilmAssetsForInspection(testId: string, zoneId: string) {
  const sceneLinks = Object.hasOwn(inspectionAssets, testId) ? inspectionAssets[testId] : undefined;
  const ids = sceneLinks && Object.hasOwn(sceneLinks, zoneId) ? sceneLinks[zoneId] : [];
  const sceneAssets = getFilmAssetsForScene(testId);
  return ids.flatMap(id => {
    const asset = sceneAssets.find(candidate => candidate.id === id);
    return asset ? [asset] : [];
  });
}
