// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as db from '../services/db';
import {
  PRELOADED_CAMPAIGNS, PRELOADED_TESTS, SAW_I_SUPPORTING_CHARACTERS, SAW_I_SUPPORTING_CONTENT_ID,
} from '../services/preloadedData';
import { DERNIER_RELAIS_CONTENT_ID } from '../services/dernierRelaisData';
import { UNE_DE_MINUIT_CONTENT_ID } from '../services/laUneDeMinuitData';
import { ROSTER_CONTENT_ID } from '../services/rosterData';
import type { CharacterProfile } from '../types';

const previousPacks = [DERNIER_RELAIS_CONTENT_ID, UNE_DE_MINUIT_CONTENT_ID, ROSTER_CONTENT_ID];
const profile = (id: string) => SAW_I_SUPPORTING_CHARACTERS.find(character => character.id === id)!;
const ids = ['canon-zep-hindle', 'canon-david-tapp', 'canon-steven-sing'];

function seedExistingLibrary(characters: CharacterProfile[] = []) {
  localStorage.setItem(db.CONTENT_INSTALLATIONS_KEY, JSON.stringify(previousPacks));
  db.saveCampaigns([{ ...PRELOADED_CAMPAIGNS[0], title: 'Ma campagne conservée', characterIds: [] }]);
  db.saveCharacters(characters);
  db.saveTests([{
    ...PRELOADED_TESTS.find(test => test.id === 'test-s1-bathroom')!,
    title: 'Ma salle conservée', openingTape: 'Mon dialogue.', timerSeconds: 417,
  }]);
  db.saveTimeline([]);
  db.saveRuns([]);
}

beforeEach(() => localStorage.clear());
afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('Saw I supporting dossiers are delivered safely to existing saves', () => {
  it('adds only missing exact IDs while preserving edited canon, custom namesakes and the active run', () => {
    const editedTapp = {
      ...profile('canon-david-tapp'), name: 'Mon inspecteur Tapp', notes: 'Ma fiche réécrite.',
      updatedAt: '2026-12-10T12:00:00.000Z',
    };
    const customZep = { ...profile('canon-zep-hindle'), id: 'my-zep', canonStatus: 'custom' as const };
    seedExistingLibrary([customZep, editedTapp]);
    localStorage.setItem('jigsaw_active_sim', 'saved simulation bytes');
    const beforeCampaigns = localStorage.getItem('jigsaw_campaigns');
    const beforeTests = localStorage.getItem('jigsaw_tests');

    db.initializeDB();
    expect(db.getCharacters()).toEqual([
      customZep, editedTapp, profile('canon-zep-hindle'), profile('canon-steven-sing'),
    ]);
    expect(localStorage.getItem('jigsaw_campaigns')).toBe(beforeCampaigns);
    expect(localStorage.getItem('jigsaw_tests')).toBe(beforeTests);
    expect(localStorage.getItem('jigsaw_active_sim')).toBe('saved simulation bytes');
    expect(JSON.parse(localStorage.getItem(db.CONTENT_INSTALLATIONS_KEY)!))
      .toEqual([...previousPacks, SAW_I_SUPPORTING_CONTENT_ID]);

    db.initializeDB();
    for (const id of ids) expect(db.getCharacters().filter(character => character.id === id)).toHaveLength(1);
  });

  it('includes the three dossiers once in a new library and does not restore deliberate deletions', () => {
    db.initializeDB();
    for (const id of ids) expect(db.getCharacters().filter(character => character.id === id)).toHaveLength(1);
    db.saveCharacters([]);
    db.initializeDB();
    expect(db.getCharacters()).toEqual([]);
  });

  it('resumes an interrupted journal write without overwriting an edit made after the records were saved', () => {
    seedExistingLibrary();
    const originalSetItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, key: string, value: string) {
      if (key === db.CONTENT_INSTALLATIONS_KEY && value.includes(SAW_I_SUPPORTING_CONTENT_ID)) {
        throw new DOMException('Installation journal unavailable', 'QuotaExceededError');
      }
      originalSetItem.call(this, key, value);
    });
    expect(() => db.initializeDB()).toThrow('Installation journal unavailable');
    expect(JSON.parse(localStorage.getItem('jigsaw_characters')!).map((character: CharacterProfile) => character.id))
      .toEqual(ids);
    expect(JSON.parse(localStorage.getItem(db.CONTENT_INSTALLATIONS_KEY)!)).toEqual(previousPacks);
    vi.restoreAllMocks();

    const partial = JSON.parse(localStorage.getItem('jigsaw_characters')!) as CharacterProfile[];
    db.saveCharacters(partial.map(character => character.id === 'canon-steven-sing'
      ? { ...character, notes: 'Annotation écrite pendant la reprise.' } : character));
    db.initializeDB();
    expect(db.getCharacters()).toHaveLength(3);
    expect(db.getCharacters().find(character => character.id === 'canon-steven-sing')?.notes)
      .toBe('Annotation écrite pendant la reprise.');
    expect(JSON.parse(localStorage.getItem(db.CONTENT_INSTALLATIONS_KEY)!)
      .filter((id: string) => id === SAW_I_SUPPORTING_CONTENT_ID)).toHaveLength(1);
  });

  it('carries deletion history through backup import while an older backup receives the new dossiers', () => {
    seedExistingLibrary([{ ...profile('canon-zep-hindle'), notes: 'Mon ancien dossier de Zep.' }]);
    const oldBackup = JSON.stringify({
      settings: db.getSettings(), campaigns: JSON.parse(localStorage.getItem('jigsaw_campaigns')!),
      characters: JSON.parse(localStorage.getItem('jigsaw_characters')!),
      tests: JSON.parse(localStorage.getItem('jigsaw_tests')!), timeline: [], runs: [],
      contentInstallations: previousPacks,
    });
    db.initializeDB();
    db.saveCharacters(db.getCharacters().filter(character => character.id !== 'canon-steven-sing'));
    const currentBackup = db.exportBackupJSON();
    localStorage.clear();
    expect(db.importBackupJSON(currentBackup)).toBe(true);
    expect(db.getCharacters().map(character => character.id)).toEqual(['canon-zep-hindle', 'canon-david-tapp']);
    expect(db.getCharacters()[0].notes).toBe('Mon ancien dossier de Zep.');

    expect(db.importBackupJSON(oldBackup)).toBe(true);
    expect(db.getCharacters().map(character => character.id)).toEqual(ids);
    expect(db.getCharacters()[0].notes).toBe('Mon ancien dossier de Zep.');
  });

  it('defers every write while the vault is locked and installs the dossiers after unlocking', () => {
    seedExistingLibrary();
    localStorage.setItem('jigsaw_is_encrypted', 'true');
    localStorage.setItem('jigsaw_encrypted_vault', 'opaque existing vault');
    const before = { ...localStorage };
    db.initializeDB();
    expect(db.getCharacters()).toEqual([]);
    expect({ ...localStorage }).toEqual(before);

    localStorage.setItem('jigsaw_is_encrypted', 'false');
    expect(db.getCharacters().map(character => character.id)).toEqual(ids);
    expect(localStorage.getItem('jigsaw_encrypted_vault')).toBe('opaque existing vault');
  });
});
