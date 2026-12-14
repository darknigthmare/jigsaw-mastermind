export type FilmId = 'saw-i' | 'saw-ii' | 'saw-iii' | 'saw-iv' | 'saw-v' | 'saw-vi' | 'saw-vii' | 'jigsaw' | 'spiral' | 'saw-x';
export interface FilmAsset {
  id: string;
  title: string;
  filmId: FilmId;
  category: 'trap-part' | 'prop' | 'character' | 'texture' | 'hud' | 'environment';
  groupId: string;
  src: string;
  width: number;
  height: number;
  sceneIds: string[];
  role: 'primary' | 'part' | 'variant';
  reviewStatus: 'review-needed' | 'visual-review';
  notes: string;
  sha256: string;
  origin: 'recovered' | 'generated';
  originalFilename?: string;
  referenceIds: string[];
  characterId?: string;
}
export interface FilmAssetGroup {
  id: string;
  title: string;
  filmId: FilmId;
  sceneIds: string[];
}
