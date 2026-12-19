// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TheatreScene } from '../components/common/TheatreScene';
import { AppProvider, useApp } from '../context/AppContext';
import * as filmAssets from '../data/filmAssets';
import { PRELOADED_CAMPAIGNS, PRELOADED_TESTS } from '../services/preloadedData';
import { TheatreMode } from '../views/TheatreMode';

vi.mock('../services/sound', () => ({
  startTapeHum: vi.fn(), stopTapeHum: vi.fn(), playClick: vi.fn(), playBeep: vi.fn(),
  playChime: vi.fn(), playAlarm: vi.fn(), playTick: vi.fn(), playBillyLaughter: vi.fn(),
}));
vi.mock('../components/common/TapePlayer', () => ({
  TapePlayer: ({ onTogglePlay }: { onTogglePlay: (playing: boolean) => void }) =>
    <button onClick={() => onTogglePlay(false)}>Pause narrative</button>,
}));

const tests = ['test-s1-bathroom', 'test-s2-death-mask']
  .map(id => PRELOADED_TESTS.find(test => test.id === id)!);
const sceneProps = {
  campaign: PRELOADED_CAMPAIGNS.find(campaign => campaign.id === 'camp-saw-i')!,
  tests, currentTestIndex: 0, completedTestIds: [],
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

describe('Exploration of the reconstructed film set', () => {
  it('keeps the puzzle view and opens each visible object from the reconstruction, with focus returning to its marker', () => {
    render(<TheatreScene {...sceneProps} />);
    const puzzleImage = screen.getByRole('img', { name: /^Salle carrelée originale/ });
    const puzzleSource = puzzleImage.getAttribute('src');
    expect(screen.queryByRole('img', { name: /^Reconstitution de la salle de bains/ })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Explorer le décor' }));
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Salle de bains de Saw (2004)' }));
    expect(screen.getByRole('img', { name: /^Reconstitution de la salle de bains/ }).getAttribute('src'))
      .toBe(`${import.meta.env.BASE_URL}film-assets/saw-i/saw-i-bathroom-empty-set.png`);

    for (const [label, assetId] of [
      ['Urinoir', 'saw-i-urinal'],
      ['Toilettes', 'saw-i-toilet'],
      ['Baignoire', 'saw-i-bathtub'],
      ['Lavabo', 'saw-i-sink'],
      ['Plafonnier', 'saw-i-fluorescent-light'],
    ]) {
      const marker = screen.getByRole('button', { name: `Repère du décor : ${label}` });
      const asset = filmAssets.getFilmAssetsForScene('test-s1-bathroom').find(item => item.id === assetId)!;
      fireEvent.click(marker);
      expect(screen.getByRole('img', { name: asset.title }).getAttribute('src')).toBe(`${import.meta.env.BASE_URL}${asset.src}`);
      expect(document.activeElement).toBe(screen.getByRole('heading', { name: asset.title }));
      fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
      expect(document.activeElement).toBe(marker);
    }

    const clock = filmAssets.getFilmAssetsForScene('test-s1-bathroom').find(item => item.id === 'saw-i-bathroom-clock')!;
    expect(within(screen.getByRole('group', { name: 'Repères dans la reconstitution' }))
      .queryByRole('button', { name: /Horloge/ })).toBeNull();
    const offscreenClock = within(screen.getByRole('group', { name: 'Objets hors champ' }))
      .getByRole('button', { name: `Ouvrir depuis le décor : ${clock.title}` });
    fireEvent.click(offscreenClock);
    expect(screen.getByRole('img', { name: clock.title })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
    expect(document.activeElement).toBe(offscreenClock);
    expect(puzzleImage.isConnected).toBe(true);
    expect(puzzleImage.getAttribute('src')).toBe(puzzleSource);
    expect(screen.getByRole('button', { name: 'Examiner Registre d’entretien' })).toBeTruthy();
  });

  it('closes with Escape, returns to the disclosure, and resets when the active scene changes', () => {
    const { rerender } = render(<TheatreScene {...sceneProps} />);
    fireEvent.click(screen.getByRole('button', { name: 'Explorer le décor' }));
    fireEvent.keyDown(screen.getByRole('heading', { name: 'Salle de bains de Saw (2004)' }), { key: 'Escape' });
    const disclosure = screen.getByRole('button', { name: 'Explorer le décor' });
    expect(document.activeElement).toBe(disclosure);
    expect(disclosure.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(disclosure);
    fireEvent.click(screen.getByRole('button', { name: 'Repère du décor : Baignoire' }));
    fireEvent.click(screen.getByRole('button', { name: 'Revenir à la pièce' }));
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Explorer le décor' }));

    rerender(<TheatreScene {...sceneProps} currentTestIndex={1} />);
    expect(screen.queryByRole('button', { name: 'Explorer le décor' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Refermer le décor' })).toBeNull();
    rerender(<TheatreScene {...sceneProps} />);
    expect(screen.getByRole('button', { name: 'Explorer le décor' }).getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('button', { name: 'Revenir au point d’inspection' })).toBeNull();
  });

  it('keeps the object list usable if the backdrop fails and returns to the matching list item after a marker disappears', () => {
    render(<TheatreScene {...sceneProps} />);
    fireEvent.click(screen.getByRole('button', { name: 'Explorer le décor' }));
    const backdrop = screen.getByRole('img', { name: /^Reconstitution de la salle de bains/ });
    fireEvent.click(screen.getByRole('button', { name: 'Repère du décor : Baignoire' }));
    fireEvent.error(backdrop);
    expect(screen.getByText('Décor indisponible')).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Repères dans la reconstitution' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au point d’inspection' }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ouvrir depuis le décor : Baignoire de la salle de bains' }));
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir depuis le décor : Lavabo mural de la salle de bains' }));
    expect(screen.getByRole('img', { name: 'Lavabo mural de la salle de bains' })).toBeTruthy();
  });

  it('omits unavailable scene assets and does not offer a set when its background is absent', () => {
    const actualGetAssets = filmAssets.getFilmAssetsForScene;
    const readAssets = vi.spyOn(filmAssets, 'getFilmAssetsForScene')
      .mockImplementation(testId => actualGetAssets(testId).filter(asset => asset.id !== 'saw-i-sink'));
    const { rerender } = render(<TheatreScene {...sceneProps} />);
    fireEvent.click(screen.getByRole('button', { name: 'Explorer le décor' }));
    expect(screen.queryByRole('button', { name: 'Repère du décor : Lavabo' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Ouvrir depuis le décor : Lavabo mural de la salle de bains' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Repère du décor : Urinoir' })).toBeTruthy();

    readAssets.mockImplementation(testId => actualGetAssets(testId).filter(asset => asset.id !== 'saw-i-bathroom-empty-set'));
    rerender(<TheatreScene {...sceneProps} />);
    expect(screen.queryByRole('heading', { name: 'Salle de bains de Saw (2004)' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Examiner Registre d’entretien' })).toBeTruthy();
  });

  it('isolates exploration shortcuts without modifying the running game or its saved snapshot', () => {
    vi.useFakeTimers();
    render(<AppProvider><RunHarness /></AppProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Lancer Saw I' }));
    fireEvent.click(screen.getByRole('button', { name: 'Pause narrative' }));
    const before = localStorage.getItem('jigsaw_active_sim');
    expect(before).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Explorer le décor' }));
    const heading = screen.getByRole('heading', { name: 'Salle de bains de Saw (2004)' });
    for (const key of [' ', '1', '2', 'c']) fireEvent.keyDown(heading, { key });
    const marker = screen.getByRole('button', { name: 'Repère du décor : Baignoire' });
    fireEvent.click(marker);
    fireEvent.keyDown(screen.getByRole('heading', { name: 'Baignoire de la salle de bains' }), { key: 'Escape' });
    expect(document.activeElement).toBe(marker);
    fireEvent.keyDown(marker, { key: 'Escape' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Explorer le décor' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Lancer Saw I' })).toBeNull();
    expect(localStorage.getItem('jigsaw_active_sim')).toBe(before);
  });
});
