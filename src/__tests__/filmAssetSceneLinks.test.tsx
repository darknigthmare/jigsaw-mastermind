// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TheatreScene } from '../components/common/TheatreScene';
import { AppProvider, useApp } from '../context/AppContext';
import * as filmAssets from '../data/filmAssets';
import { PRELOADED_CAMPAIGNS, PRELOADED_TESTS } from '../services/preloadedData';
import { getFilmAssetsForInspection } from '../services/filmAssetInspection';
import { TheatreMode } from '../views/TheatreMode';

vi.mock('../services/sound', () => ({
  startTapeHum: vi.fn(), stopTapeHum: vi.fn(), playClick: vi.fn(), playBeep: vi.fn(),
  playChime: vi.fn(), playAlarm: vi.fn(), playTick: vi.fn(), playBillyLaughter: vi.fn(),
}));
vi.mock('../components/common/TapePlayer', () => ({
  TapePlayer: ({ onTogglePlay }: { onTogglePlay: (playing: boolean) => void }) =>
    <button onClick={() => onTogglePlay(false)}>Pause narrative</button>,
}));

const campaign = PRELOADED_CAMPAIGNS.find(item => item.id === 'camp-saw-i')!;
const tests = ['test-s1-bathroom', 'test-s1-bear-trap', 'test-s2-death-mask']
  .map(id => PRELOADED_TESTS.find(test => test.id === id)!);
const sceneProps = {
  campaign, tests, currentTestIndex: 0, completedTestIds: [],
  isFinished: false, isPlayingTape: false, isPuzzleActive: true,
};

function RunHarness() {
  const app = useApp();
  return app.activeSimulation ? <TheatreMode />
    : <button onClick={() => app.startSimulation('camp-saw-i')}>Lancer Saw I</button>;
}

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
  localStorage.clear();
});

describe('Film visuals linked to theatre inspection points', () => {
  it('opens the exact piece, focuses its preview and returns to the triggering inspection link', () => {
    render(<TheatreScene {...sceneProps} />);
    fireEvent.click(screen.getByRole('button', { name: 'Examiner Chaîne au tuyau' }));
    const openHandle = screen.getByRole('button', { name: 'Ouvrir le visuel : Scie de Gordon — poignée' });
    fireEvent.click(openHandle);

    expect((screen.getByRole('combobox', { name: 'Collection' }) as HTMLSelectElement).value).toBe('gordon-hacksaw');
    expect(screen.getByRole('button', { name: /^Pièces/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('img', { name: 'Scie de Gordon — poignée' })).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Scie de Gordon — poignée' }));
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
    expect(document.activeElement).toBe(openHandle);

    // If the player examines another point before returning, the old link may
    // be gone. Return to the currently selected inspection point instead.
    fireEvent.click(screen.getByRole('button', { name: 'Examiner Néon' }));
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
    expect(document.activeElement).toBe(within(screen.getByRole('group', { name: 'Points d’inspection de la pièce' }))
      .getByRole('button', { name: /Néon/ }));
  });

  it('resets requests on scene changes and does not carry a timer selection into another film', () => {
    const { rerender } = render(<TheatreScene {...sceneProps} currentTestIndex={1} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir le visuel : Minuteur — étude' }));
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir l’aperçu' }));
    expect(screen.getByRole('img', { name: 'Minuteur — étude' })).toBeTruthy();

    rerender(<TheatreScene {...sceneProps} currentTestIndex={2} />);
    expect(screen.getByRole('img', { name: 'Masque de Vénus — vue complète' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Revenir au point d’inspection' })).toBeNull();
    expect(screen.queryByRole('img', { name: 'Minuteur — étude' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir le visuel : Coque — côté gauche' }));
    expect(screen.getByRole('img', { name: 'Coque — côté gauche' })).toBeTruthy();

    rerender(<TheatreScene {...sceneProps} currentTestIndex={1} />);
    expect(screen.getByRole('img', { name: 'Piège à ours inversé — vue complète' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Revenir au point d’inspection' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Agrandir l’aperçu' }).getAttribute('aria-expanded')).toBe('false');
  });

  it('omits links when their assets are unavailable, without substituting a similar piece from another film', () => {
    const originalGetAssets = filmAssets.getFilmAssetsForScene;
    vi.spyOn(filmAssets, 'getFilmAssetsForScene').mockImplementation(testId =>
      originalGetAssets(testId).filter(asset => !asset.id.startsWith('saw-i-hacksaw') && asset.id !== 'saw-i-gordon-hacksaw'));
    render(<TheatreScene {...sceneProps} />);
    fireEvent.click(screen.getByRole('button', { name: 'Examiner Chaîne au tuyau' }));
    expect(screen.queryByRole('group', { name: 'Dossier visuel du film' })).toBeNull();
    expect(screen.queryByRole('button', { name: /^Ouvrir le visuel/ })).toBeNull();
    expect(getFilmAssetsForInspection('test-s1-bathroom', 'presse')).toEqual([]);
    expect(getFilmAssetsForInspection('test-s2-razor-box', 'baignoire')).toEqual([]);
    expect(getFilmAssetsForInspection('unknown', 'registre')).toEqual([]);
  });

  it('keeps the active game snapshot unchanged while the player opens, compares and exits a visual', () => {
    vi.useFakeTimers();
    render(<AppProvider><RunHarness /></AppProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Lancer Saw I' }));
    fireEvent.click(screen.getByRole('button', { name: 'Pause narrative' }));
    const before = localStorage.getItem('jigsaw_active_sim');
    expect(before).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Examiner Chaîne au tuyau' }));
    const open = screen.getByRole('button', { name: 'Ouvrir le visuel : Scie de Gordon — poignée' });
    fireEvent.click(open);
    const heading = screen.getByRole('heading', { name: 'Scie de Gordon — poignée' });
    for (const key of [' ', '1', '2', 'c']) fireEvent.keyDown(heading, { key });
    fireEvent.click(screen.getByRole('button', { name: 'Clair' }));
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir l’aperçu' }));
    fireEvent.keyDown(heading, { key: 'Escape' });
    fireEvent.keyDown(screen.getByRole('button', { name: 'Agrandir l’aperçu' }), { key: 'Escape' });

    expect(document.activeElement).toBe(open);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(localStorage.getItem('jigsaw_active_sim')).toBe(before);
    expect(screen.queryByRole('button', { name: 'Lancer Saw I' })).toBeNull();
  });
});
