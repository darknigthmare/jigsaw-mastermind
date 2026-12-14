// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FilmAssetInspector } from '../components/common/FilmAssetInspector';

vi.mock('../data/filmAssets', () => {
  const defaults = {
    filmId: 'saw-i', category: 'trap-part', width: 800, height: 600,
    reviewStatus: 'review-needed', notes: 'Internal production note.',
  };
  const assets = [
    { ...defaults, id: 'mask', title: 'Le masque complet', groupId: 'mask', role: 'primary', src: '/objects/mask.png', sceneIds: ['first'] },
    { ...defaults, id: 'dial', title: 'Le cadran', groupId: 'mask', role: 'part', src: 'objects/dial.png', sceneIds: ['first'] },
    { ...defaults, id: 'hand', title: 'L’aiguille', groupId: 'mask', role: 'part', src: 'objects/hand.png', sceneIds: ['first'] },
    { ...defaults, id: 'dial-variant', title: 'Cadran alternatif', groupId: 'mask', role: 'variant', src: 'objects/dial-variant.png', sceneIds: ['first'] },
    { ...defaults, id: 'tape', title: 'Le magnétophone', groupId: 'recorder', role: 'primary', src: 'objects/recorder.png', sceneIds: ['first'], reviewStatus: 'visual-review' },
    { ...defaults, id: 'shell', title: 'La coque', groupId: 'venus', role: 'part', src: 'objects/shell.png', sceneIds: ['second'] },
  ];
  return {
    FILM_ASSET_GROUPS: [
      { id: 'mask', title: 'Le masque — Saw I', filmId: 'saw-i', sceneIds: ['first'] },
      { id: 'recorder', title: 'Le poste d’écoute', filmId: 'saw-i', sceneIds: ['first'] },
      { id: 'venus', title: 'Le masque de Vénus', filmId: 'saw-ii', sceneIds: ['second'] },
    ],
    getFilmAssetsForScene: (testId: string) => assets.filter(asset => asset.sceneIds.includes(testId)),
  };
});

afterEach(cleanup);

describe('Film asset inspection in the theatre', () => {
  it('lets the player inspect individual pieces and variants and enlarge the selected picture', () => {
    render(<FilmAssetInspector testId="first" />);

    const fullPicture = screen.getByRole('img', { name: 'Le masque complet' });
    expect(fullPicture.getAttribute('src')).toBe(`${import.meta.env.BASE_URL}objects/mask.png`);
    expect(fullPicture.getAttribute('loading')).toBe('lazy');
    expect(screen.queryByText('Internal production note.')).toBeNull();
    expect(screen.getByText('Fidélité visuelle à valider')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /^Pièces/ }));
    const pieces = screen.getByRole('group', { name: 'Sélection des pièces' });
    expect(within(pieces).getAllByRole('button')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'Le cadran' })).toBeTruthy();
    fireEvent.click(within(pieces).getByRole('button', { name: 'Voir L’aiguille' }));
    expect(screen.getByRole('img', { name: 'L’aiguille' })).toBeTruthy();
    expect(screen.queryByRole('img', { name: 'Le cadran' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Agrandir l’aperçu' }));
    expect(screen.getByRole('button', { name: 'Réduire l’aperçu' }).getAttribute('aria-expanded')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: /^Variantes/ }));
    expect(screen.getByRole('img', { name: 'Cadran alternatif' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Voir L’aiguille' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Agrandir l’aperçu' }).getAttribute('aria-expanded')).toBe('false');
  });

  it('resets the piece, filter and enlargement when the collection or scene changes', () => {
    const { rerender } = render(<FilmAssetInspector testId="first" />);
    fireEvent.click(screen.getByRole('button', { name: /^Pièces/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Voir L’aiguille' }));
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir l’aperçu' }));

    fireEvent.change(screen.getByRole('combobox', { name: 'Collection' }), { target: { value: 'recorder' } });
    expect(screen.getByRole('img', { name: 'Le magnétophone' })).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Type d’aperçu' })).toBeNull();
    expect(screen.queryByText('Fidélité visuelle à valider')).toBeNull();
    expect(screen.getByRole('button', { name: 'Agrandir l’aperçu' }).getAttribute('aria-expanded')).toBe('false');

    fireEvent.change(screen.getByRole('combobox', { name: 'Collection' }), { target: { value: 'mask' } });
    expect(screen.getByRole('img', { name: 'Le masque complet' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Vue d’ensemble/ }).getAttribute('aria-pressed')).toBe('true');

    rerender(<FilmAssetInspector testId="second" />);
    expect(screen.getByRole('img', { name: 'La coque' })).toBeTruthy();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByRole('button', { name: /^Variantes/ })).toBeNull();

    rerender(<FilmAssetInspector testId="first" />);
    expect(screen.getByRole('img', { name: 'Le masque complet' })).toBeTruthy();
    rerender(<FilmAssetInspector testId="unmapped" />);
    expect(screen.queryByRole('region')).toBeNull();
  });

  it('keeps the collection usable after a failed image and clears the error for another piece', () => {
    render(<FilmAssetInspector testId="first" />);
    fireEvent.error(screen.getByRole('img', { name: 'Le masque complet' }));

    expect(screen.getByRole('status').textContent).toContain('Aperçu indisponible');
    expect(screen.queryByRole('button', { name: 'Agrandir l’aperçu' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Pièces/ }));
    expect(screen.getByRole('img', { name: 'Le cadran' })).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByRole('button', { name: 'Agrandir l’aperçu' })).toBeTruthy();
  });
});
