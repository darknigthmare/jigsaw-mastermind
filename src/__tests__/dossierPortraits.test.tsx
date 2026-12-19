// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Dossiers } from '../views/Dossiers';
import { PRELOADED_CHARACTERS, SAW_I_SUPPORTING_CHARACTERS } from '../services/preloadedData';
import { getCharacterPortrait } from '../data/filmAssets';
import type { CharacterProfile } from '../types';

const app = vi.hoisted(() => ({
  characters: [] as CharacterProfile[],
  currentView: 'characters',
  settings: { visualNoise: false },
  setView: vi.fn(), addCharacter: vi.fn(), updateCharacter: vi.fn(), deleteCharacter: vi.fn(),
}));

vi.mock('../context/AppContext', () => ({ useApp: () => app }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('Canonical dossier portraits', () => {
  it('renders Zep, Tapp and Sing from their exact canonical IDs without assigning images to custom namesakes', () => {
    app.characters = [
      ...SAW_I_SUPPORTING_CHARACTERS,
      ...SAW_I_SUPPORTING_CHARACTERS.map(character => ({
        ...character, id: `custom-${character.id}`, canonStatus: 'custom' as const,
        notes: 'Ma version de ce personnage.',
      })),
    ];
    const originalProfiles = structuredClone(app.characters);
    render(<Dossiers />);

    expect(screen.getAllByRole('img')).toHaveLength(3);
    for (const character of SAW_I_SUPPORTING_CHARACTERS) {
      const asset = getCharacterPortrait(character.id)!;
      expect(asset, character.id).toBeDefined();
      const image = screen.getByRole('img', { name: `Portrait de ${character.name} dans Saw (2004)` });
      expect(image.getAttribute('src')).toBe(`${import.meta.env.BASE_URL}${asset.src}`);
      expect(getCharacterPortrait(`custom-${character.id}`)).toBeUndefined();
    }
    expect(app.characters).toEqual(originalProfiles);
    expect(app.updateCharacter).not.toHaveBeenCalled();
  });

  it('uses explicit Amanda and John identities, preserves custom namesakes and survives a missing portrait', () => {
    const amanda = PRELOADED_CHARACTERS.find(character => character.id === 'canon-amanda-young')!;
    const john = PRELOADED_CHARACTERS.find(character => character.id === 'canon-john-kramer')!;
    app.characters = [
      amanda,
      john,
      { ...amanda, id: 'custom-amanda', canonStatus: 'custom', notes: 'Conserver ma fiche personnalisée.' },
      { ...amanda, id: 'canon-unmapped', name: 'Personnage sans portrait' },
    ];
    const originalProfiles = structuredClone(app.characters);
    render(<Dossiers />);

    const amandaImage = screen.getByRole('img', { name: `Portrait de ${amanda.name} dans Saw (2004)` });
    const johnImage = screen.getByRole('img', { name: `Portrait de ${john.name} dans Saw (2004)` });
    expect(screen.getAllByRole('img')).toHaveLength(2);
    for (const [character, image] of [[amanda, amandaImage], [john, johnImage]] as const) {
      const asset = getCharacterPortrait(character.id)!;
      expect(image.getAttribute('src')).toBe(`${import.meta.env.BASE_URL}${asset.src.replace(/^\/+/, '')}`);
      expect(image.getAttribute('loading')).toBe('lazy');
    }
    expect(screen.getByRole('button', { name: 'EDIT' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'DELETE' })).toBeTruthy();

    fireEvent.error(johnImage);
    expect(screen.getByRole('img', { name: `Portrait de ${john.name} indisponible` })).toBeTruthy();
    expect(screen.queryByRole('img', { name: `Portrait de ${john.name} dans Saw (2004)` })).toBeNull();
    expect(screen.getByRole('img', { name: `Portrait de ${amanda.name} dans Saw (2004)` })).toBeTruthy();
    expect(app.characters).toEqual(originalProfiles);
    expect(app.updateCharacter).not.toHaveBeenCalled();
    expect(app.deleteCharacter).not.toHaveBeenCalled();
  });
});
