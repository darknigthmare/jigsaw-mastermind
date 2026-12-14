// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import * as db from '../services/db';
import { SAW_ONE_TWO_TESTS } from '../services/sawOneTwoData';
import type { SymbolicTest } from '../types';

const UPGRADE_ID = 'saw-one-two-film-asset-copy-v1';
// Texts shipped before the visual dossier, kept as full saved-value fixtures.
const OLD_AMANDA_TAPE = 'Amanda. Tu as survécu en laissant les autres décider à ta place. La chambre scellée contient un banc, un magnétophone et une console à deux arbres. Les index des arbres doivent totaliser exactement quinze pour libérer le verrou. Trouve l’alignement, puis décide si le dégagement reste visible après ton passage. Le masque n’est pas dans la salle : seule la serrure l’est.';
const OLD_MASK_NOTE = 'Référence documentaire : Saw (2004), la chambre du masque et le compte à rebours. Lecture jouée : les deux arbres, le total de 15 et la combinaison laissée visible. Non reproduits : le geste, la blessure, le matériel et la procédure — la salle se lit, elle ne s’exécute pas.';
const OLD_BATHROOM_NOTE = 'Référence documentaire : Saw (2004), la salle carrelée et la clé dissimulée. Lecture jouée : le registre d’entretien, la dalle et le partage de la clé. Non reproduits : le geste, la blessure, le matériel et la procédure — la salle se lit, elle ne s’exécute pas.';
const OLD_DRILL_NOTE = 'Référence documentaire : Saw (2004), l’atelier et la presse. Lecture jouée : le régime moteur, le rapport de courroie et la plaque de vitesse. Non reproduits : le geste, la blessure, le matériel et la procédure — la salle se lit, elle ne s’exécute pas.';
const OLD_DEATH_MASK_NOTE = 'Référence documentaire : Saw II (2005), l’entrée scellée de la maison. Lecture jouée : le registre d’intake, la date et le compte qui ouvre le verrou. Non reproduits : le geste, la blessure, le matériel et la procédure — la salle se lit, elle ne s’exécute pas.';

const seed = (id: string) => SAW_ONE_TWO_TESTS.find(test => test.id === id)!;

afterEach(() => localStorage.clear());

describe('Existing saves receive the film asset copy correction', () => {
  it('patches only untouched fields once, preserving edited copy, custom records, deletions and the vault lock', () => {
    for (const editedAmandaTape of [false, true]) {
      localStorage.clear();
      db.initializeDB(); // All existing public packs were installed before this saved library.
      localStorage.setItem(db.CONTENT_UPGRADES_KEY, JSON.stringify(['saw-one-two-rewrite-v1']));

      const amanda: SymbolicTest = {
        ...seed('test-s1-bear-trap'),
        openingTape: editedAmandaTape ? OLD_AMANDA_TAPE.replace('Amanda.', 'Ma cassette personnalisée.') : OLD_AMANDA_TAPE,
        sourceNote: OLD_MASK_NOTE,
        rules: 'Ma consigne personnelle.',
        clues: ['Mon indice personnel.'],
        timerSeconds: 321,
        choices: [{ id: 'my-choice', text: 'Mon choix.', scoresEffect: { courage: 4 }, narrativeImpact: 'Ma conséquence.' }],
        updatedAt: '2026-12-01T10:00:00.000Z',
      };
      const editedBathroom = {
        ...seed('test-s1-bathroom'),
        sourceNote: OLD_BATHROOM_NOTE.replace('la salle carrelée', 'ma salle réécrite'),
      };
      const renamedDrill = {
        ...seed('test-s1-drill-chair'), title: 'Mon atelier personnel', sourceNote: OLD_DRILL_NOTE,
      };
      const deathMask = {
        ...seed('test-s2-death-mask'), openingTape: 'Mon entrée personnalisée.', sourceNote: OLD_DEATH_MASK_NOTE,
      };
      const customCopy = { ...amanda, id: 'custom-mask-study' };
      const previousSave = [amanda, editedBathroom, renamedDrill, deathMask, customCopy];
      db.saveTests(previousSave);

      const lockedTests = localStorage.getItem('jigsaw_tests');
      const lockedUpgrades = localStorage.getItem(db.CONTENT_UPGRADES_KEY);
      localStorage.setItem('jigsaw_is_encrypted', 'true');
      db.initializeDB();
      expect(localStorage.getItem('jigsaw_tests')).toBe(lockedTests);
      expect(localStorage.getItem(db.CONTENT_UPGRADES_KEY)).toBe(lockedUpgrades);

      localStorage.setItem('jigsaw_is_encrypted', 'false');
      const upgraded = db.getTests();
      expect(upgraded).toEqual([
        { ...amanda, openingTape: editedAmandaTape ? amanda.openingTape : seed(amanda.id).openingTape, sourceNote: seed(amanda.id).sourceNote },
        editedBathroom,
        renamedDrill,
        { ...deathMask, sourceNote: seed(deathMask.id).sourceNote },
        customCopy,
      ]);
      expect(upgraded.some(test => test.id === 'test-s2-razor-box')).toBe(false);
      const upgrades: string[] = JSON.parse(localStorage.getItem(db.CONTENT_UPGRADES_KEY)!);
      expect(upgrades).toContain('saw-one-two-rewrite-v1');
      expect(upgrades.filter(id => id === UPGRADE_ID)).toHaveLength(1);

      const savedAfterUpgrade = localStorage.getItem('jigsaw_tests');
      db.initializeDB();
      expect(localStorage.getItem('jigsaw_tests')).toBe(savedAfterUpgrade);

      // Reusing the old words after the one-time correction is a user's edit.
      const deliberateReversion = upgraded
        .filter(test => test.id !== deathMask.id)
        .map(test => test.id === amanda.id ? { ...test, openingTape: OLD_AMANDA_TAPE, sourceNote: OLD_MASK_NOTE } : test);
      db.saveTests(deliberateReversion);
      expect(db.getTests()).toEqual(deliberateReversion);
      expect(JSON.parse(localStorage.getItem(db.CONTENT_UPGRADES_KEY)!).filter((id: string) => id === UPGRADE_ID)).toHaveLength(1);
    }
  });
});
