# Recette navigateur — lot visuel 04

**14 décembre 2026 · Chromium réel · ordinateur 1440 × 900 et mobile 390 × 844**

La recette part de la Control Room, lance **Saw I Trials** par son bouton et inspecte la première salle par ses commandes réelles. Elle ne modifie pas directement la simulation ni les sauvegardes. Le manifeste testé comporte **69 PNG et 19 collections** ; le présent contrôle porte sur les **huit ajouts du lot 04** et leurs raccordements dans cette salle.

## Résultat

| Vérification | Ordinateur | Mobile |
| --- | ---: | ---: |
| Nouveaux PNG sélectionnés et décodés dans l’inspecteur | 8 | 8 |
| États examinés : chaque PNG sur fond Clair puis Sombre | 16 | 16 |
| Nouveaux liens depuis les points d’inspection | 6 | 6 |
| Objets de l’explorateur : cinq repères et trois entrées hors champ | 8 | 8 |
| Erreurs JavaScript, console et réseau durant la recette | 0 | 0 |

Les huit images sont le V60 fermé, son clapet et son antenne, le couvercle du réservoir et les toilettes ouvertes, le segment de chaîne, le bracelet de cheville et le cadenas de Gordon. Les liens depuis **Registre d’entretien**, **Grille de dalles** et **Chaîne au tuyau** sélectionnent la collection, le rôle et l’image attendus, puis rendent le focus à leur déclencheur.

Le panneau **Explorer le décor** conserve le cadrage complet du fond. Les cinq repères ont une cible de 44 × 44 px contenue dans l’image aux deux formats. L’horloge, le téléphone et le bracelet restent dans **Hors champ** ; aucun repère spatial ne leur est inventé dans ce cadrage. Les boutons de liste restent numérotés et lisibles sur mobile.

Le parcours utilise **Entrée sur les repères au clavier sur ordinateur**, et des **taps sur mobile**. La réduction de l’aperçu par Échap, le retour au point d’inspection et la fermeture du décor sont exercés séparément. Les touches de raccourcis du Théâtre ne déclenchent aucune réponse, cassette ou fenêtre d’indices pendant l’inspection. Les réponses, tentatives, choix, scores et étapes restent identiques avant et après le parcours. L’écoulement normal du chronomètre n’est pas assimilé à une modification causée par l’exploration.

Aucune image visible cassée ni débordement horizontal n’est relevé. Le fond original de l’énigme conserve son chemin ; il n’est pas remplacé par la reconstitution.

## Preuves

Le [rapport JSON](browser-report.json) contient les dimensions naturelles et rendues, les chemins chargés, les deux fonds appliqués à chaque image, les liens parcourus, les rectangles des repères, les états de jeu comparés et les journaux d’erreurs. Il conserve les SHA-256 des huit PNG ainsi que les empreintes des fichiers sources utilisés ; les empreintes des sources sont revérifiées à la fin de la recette.

Les captures montrent des composants réellement affichés. Les panneaux hauts ne sont pas photographiés sur toute leur longueur à travers la zone de défilement fixe du Théâtre, afin d’éviter des bandes vides.

| Capture | Contenu |
| --- | --- |
| [bathroom-explorer-desktop.png](bathroom-explorer-desktop.png) | Fond complet de salle de bains et cinq repères. |
| [bathroom-objects-mobile.png](bathroom-objects-mobile.png) | Liste tactile des cinq objets visibles et des trois objets hors champ. |
| [v60-phone-clair-desktop.png](v60-phone-clair-desktop.png) | Téléphone complet sur fond clair. |
| [v60-cover-sombre-desktop.png](v60-cover-sombre-desktop.png) | Clapet indépendant sur fond sombre. |
| [gordon-padlock-sombre-desktop.png](gordon-padlock-sombre-desktop.png) | Cadenas sur fond sombre. |
| [gordon-cuff-clair-mobile.png](gordon-cuff-clair-mobile.png) | Bracelet sur fond clair, légende et commandes mobiles. |
| [toilet-open-cistern-clair-mobile.png](toilet-open-cistern-clair-mobile.png) | Variante de toilettes sans couvercle, sur fond clair. |

## Reproduction

Depuis la racine du dépôt, avec les dépendances npm et Python Playwright installées :

```bash
python3 docs/qa/asset-lot04/check_browser.py --chromium /tmp/chromium
```

Adapter le chemin de Chromium à l’installation locale, ou omettre `--chromium` pour utiliser le navigateur installé par Playwright. Le [script](check_browser.py) démarre son propre serveur Vite et l’arrête en fin d’exécution. Le port peut être changé avec `--port`. Il réécrit le rapport et les sept captures de ce dossier.

## Portée et limites

Cette recette valide le chargement, les contrôles d’inspection et le rendu local des éléments effectivement parcourus. Elle ne certifie pas la fidélité visuelle 1:1, un détourage parfait, un rig, une animation, un aperçu distant ou l’exhaustivité du film. Tous les nouveaux assets conservent leur statut de revue artistique.

Les sept étapes complètes de Saw I et l’ouverture de Saw II sont couvertes par la [recette du lot 03](../asset-lot03/README.md) et ne sont pas rejouées ici. Aucun blocage artificiel de réseau n’est introduit dans cette recette finale ; le repli du décor indisponible est couvert séparément par les tests du composant et la vérification initiale de l’explorateur.
