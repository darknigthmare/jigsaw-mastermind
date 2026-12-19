import { getFilmAssetsForScene } from '../data/filmAssets';

interface SetPoint {
  assetId: string;
  label: string;
  position?: readonly [number, number];
}

interface SetLayout {
  backgroundId: string;
  title: string;
  imageDescription: string;
  points: readonly SetPoint[];
}

// Positions refer to the complete, uncropped 1712 × 919 reconstruction,
// observed at SHA-256 5637d327ec33bee97610c9d0c47506000bf660366967bcab4ffaa09b026aadd8.
// They are visual links, independent of the adapted puzzle's inspection zones.
// The clock is outside this view: assigning it a wall position would invent one.
const setLayouts: Record<string, SetLayout> = {
  'test-s1-bathroom': {
    backgroundId: 'saw-i-bathroom-empty-set',
    title: 'Salle de bains de Saw (2004)',
    imageDescription: 'Reconstitution de la salle de bains sans personnages : urinoir au premier plan gauche, toilettes contre le mur gauche, baignoire au fond, lavabos à droite et plafonniers allumés.',
    points: [
      { assetId: 'saw-i-urinal', label: 'Urinoir', position: [7, 55] },
      { assetId: 'saw-i-toilet', label: 'Toilettes', position: [43, 52] },
      { assetId: 'saw-i-bathtub', label: 'Baignoire', position: [67, 49] },
      { assetId: 'saw-i-sink', label: 'Lavabo', position: [94, 55] },
      { assetId: 'saw-i-fluorescent-light', label: 'Plafonnier', position: [59, 13] },
      { assetId: 'saw-i-bathroom-clock', label: 'Horloge murale' },
      { assetId: 'saw-i-bathroom-phone', label: 'Téléphone de la salle de bains' },
      { assetId: 'saw-i-gordon-ankle-cuff', label: 'Bracelet de Gordon et accessoires' },
    ],
  },
};

export function getFilmSetForScene(testId: string) {
  const layout = Object.hasOwn(setLayouts, testId) ? setLayouts[testId] : undefined;
  if (!layout) return undefined;

  const assets = getFilmAssetsForScene(testId);
  const background = assets.find(asset => asset.id === layout.backgroundId);
  if (!background) return undefined;

  const points = layout.points.flatMap(point => {
    const asset = assets.find(candidate => candidate.id === point.assetId);
    return asset ? [{ ...point, asset }] : [];
  });
  if (!points.length) return undefined;

  return { ...layout, background, points };
}

export type FilmSet = NonNullable<ReturnType<typeof getFilmSetForScene>>;
