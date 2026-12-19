# Recette navigateur — lot visuel 03

**14 décembre 2026 · Chromium 158.0.8127.0 · Playwright Python**

Les **61 images du manifeste** ont été sélectionnées, chargées et décodées dans le Théâtre aux deux formats **1440 × 900** et **390 × 844**. Les **sept portraits canoniques** sont également chargés dans les bons dossiers : John, Amanda, Adam, Gordon, Zep, Tapp et Sing.

Le parcours a été réalisé avec les réponses et choix de l’interface : les **sept étapes de Saw I ont été terminées**, puis la première scène de Saw II a été ouverte. Aucun état de simulation n’a été injecté. Les 53 images de Saw I et les huit images de Saw II ont ainsi été examinées dans leurs scènes déclarées.

## Résultats

- Les liens d’inspection ouvrent l’image exacte dans sa collection ; l’aperçu reçoit le focus, puis le retour replace le focus sur le lien d’origine.
- Les fonds Damier, Clair et Sombre fonctionnent ; le fond choisi reste actif entre les images d’une consultation et revient à Damier au changement de scène.
- Sur un lien par format, les touches `c`, `1` et Espace n’ont modifié ni réponse, ni choix, ni score, ni étape, ni état de lecture. Échap réduit d’abord l’aperçu agrandi, puis revient au point d’inspection. La minuterie conserve son fonctionnement normal.
- Les cinq clics successifs réels sur `ROTATE (+3)` atteignent 15 ; la progression vers les scènes suivantes fonctionne.
- Les corps de Tapp et Sing apparaissent dans le filtre **Variantes** de l’atelier. Le couloir conserve le portrait de Sing seul, conformément au manifeste. Les objets de Billy restent associés à la scène d’Amanda.
- Les dimensions décodées correspondent au manifeste. Aucune image cassée visible, aucune erreur JavaScript, console ou réseau et aucun débordement horizontal de la page ou de l’inspecteur n’ont été constatés. Les miniatures restent dans leur cadre.

Le fond de salle de bains RGB est consultable dans le dossier visuel. Le fond de l’énigme et ses points d’inspection restent ceux de l’adaptation jouable.

## Transparence et formats PNG

Le lavabo et la roue avant ont été examinés dans Chromium sur fonds clair et sombre. Le rendu utilise bien leur canal alpha : aucun rectangle RGB opaque n’apparaît autour des objets et les espaces entre les rayons restent transparents. La roue conserve une marge au-dessus de sa silhouette. Ces observations portent sur le rendu aux dimensions testées ; elles ne certifient pas un détourage artistiquement parfait à tous les grossissements.

Le vérificateur a également été exécuté dans un dossier temporaire isolé avec les PNG originaux, sans modifier leurs pixels. Ces **six contrôles de format** sont enregistrés séparément dans `pngVerifierFixtures` et ne s’ajoutent pas au compte de tests Vitest :

| PNG contrôlé | Catégorie de la fixture | Résultat attendu et obtenu |
| --- | --- | --- |
| Fond réel RGB8 opaque | `environment` | Accepté |
| Fond réel RGB8 opaque | `texture` | Accepté |
| Fond réel RGB8 opaque | `prop` | Refusé : RGBA requis |
| Fond réel RGB8 opaque | `character` | Refusé : RGBA requis |
| Fond réel RGB8 opaque | `trap-part` | Refusé : RGBA requis |
| Microcassette réelle RGBA transparente | `prop` | Acceptée |

## Captures

Les captures mobiles centrent l’aperçu et sa légende lorsque l’inspecteur complet dépasse la hauteur de l’écran, afin de rester dans la zone visible du Théâtre.

| Capture | Contrôle représenté |
| --- | --- |
| [saw-i-zep-portrait-dossier-desktop.png](saw-i-zep-portrait-dossier-desktop.png) | Portrait de Zep dans son dossier canonique. |
| [saw-i-bathroom-clock-desktop.png](saw-i-bathroom-clock-desktop.png) | Horloge de la salle de bains. |
| [saw-i-bathtub-desktop.png](saw-i-bathtub-desktop.png) | Baignoire isolée sur fond clair. |
| [saw-i-sink-clair-desktop.png](saw-i-sink-clair-desktop.png) | Lavabo : transparence sur fond clair. |
| [saw-i-sink-sombre-desktop.png](saw-i-sink-sombre-desktop.png) | Lavabo : transparence sur fond sombre. |
| [saw-i-bathroom-empty-set-desktop.png](saw-i-bathroom-empty-set-desktop.png) | Vue du lieu sans personnages, PNG RGB opaque. |
| [saw-i-billy-tricycle-desktop.png](saw-i-billy-tricycle-desktop.png) | Billy et son tricycle, vue complète. |
| [saw-i-billy-seated-desktop.png](saw-i-billy-seated-desktop.png) | Billy isolé dans la sélection des pièces. |
| [saw-i-billy-tricycle-front-wheel-clair-desktop.png](saw-i-billy-tricycle-front-wheel-clair-desktop.png) | Roue avant : transparence sur fond clair. |
| [saw-i-billy-tricycle-front-wheel-sombre-desktop.png](saw-i-billy-tricycle-front-wheel-sombre-desktop.png) | Roue avant : transparence sur fond sombre. |
| [saw-i-sing-atelier-desktop.png](saw-i-sing-atelier-desktop.png) | Portrait de Sing dans le dossier visuel de l’atelier. |
| [saw-i-tapp-workshop-body-desktop.png](saw-i-tapp-workshop-body-desktop.png) | Corps de Tapp, variante statique de l’atelier. |
| [saw-i-tapp-portrait-dossier-mobile.png](saw-i-tapp-portrait-dossier-mobile.png) | Portrait de Tapp dans son dossier sur mobile. |
| [saw-i-sink-mobile.png](saw-i-sink-mobile.png) | Lavabo sur mobile. |
| [saw-i-urinal-mobile.png](saw-i-urinal-mobile.png) | Urinoir isolé sur mobile. |
| [saw-i-fluorescent-light-mobile.png](saw-i-fluorescent-light-mobile.png) | Plafonnier isolé, accessible depuis le point Néon. |
| [saw-i-billy-tricycle-empty-mobile.png](saw-i-billy-tricycle-empty-mobile.png) | Tricycle vide dans les pièces de Billy. |
| [saw-i-sing-workshop-body-mobile.png](saw-i-sing-workshop-body-mobile.png) | Corps de Sing, variante statique de l’atelier sur mobile. |
| [saw-i-zep-appartement-mobile.png](saw-i-zep-appartement-mobile.png) | Portrait de Zep dans la scène de l’appartement. |

## Trace et limites

[browser-report.json](browser-report.json) conserve les IDs des 61 images, les dimensions servies, les sept dossiers, les liens d’inspection, les scènes jouées, les diagnostics, les événements console/réseau et les SHA-256 des fichiers sources au moment des contrôles. Les empreintes ont été relues après la recette. Le contrôle de la grille tient compte des 3 px de marge prévus autour des boutons pour le focus clavier.

Cette recette valide le chargement, l’affichage et les interactions du lot. Les statuts **`review-needed`** du manifeste restent inchangés. Les références partielles, les parties reconstruites des corps et du décor, les écarts de perspective et les franges déjà signalées demeurent consignés dans les fiches du lot. Les corps sont des poses fixes et les pièces de Billy sont consultées séparément ; aucune animation de corps ni superposition articulée n’est certifiée par ces captures.
