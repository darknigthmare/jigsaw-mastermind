# Jigsaw Mastermind — Inventaire de continuation des assets par film

**Reprise du 14 décembre 2026 · base auditée : `caa01718afdb18c0fa9e6f8c35df09560a20236c`**

Ce document organise la production visuelle demandée : personnages, accessoires, pièces graphiques de pièges séparées, lieux, textures, HUD et animations, film par film. Il recense **les 68 étapes filmiques actuellement codées et les 10 étapes du roster**, pas toutes les scènes, tous les personnages ou tous les accessoires de la franchise. Tout ajout issu d’un nouveau relevé doit rejoindre l’inventaire avec sa source.

Les titres de salles, noms de cassettes et identifiants hérités sont des **repères du code**. Ils ne constituent pas une preuve de conformité au film. Les décors présents sont des **interprétations** : aucun ne reçoit ici le statut « validé 1:1 ». La fidélité visuelle demandée demeure un objectif à contrôler sur une édition et un plan identifiés.

## 1. Sources de vérité et état de reprise

| Source | Rôle |
| --- | --- |
| [sawOneTwoData.ts](../src/services/sawOneTwoData.ts) | 13 étapes de Saw I–II. |
| [sawThreeFourData.ts](../src/services/sawThreeFourData.ts) | 12 étapes de Saw III–IV. |
| [sawFiveSevenData.ts](../src/services/sawFiveSevenData.ts) | 22 étapes de Saw V–VII. |
| [sawLegacyData.ts](../src/services/sawLegacyData.ts) | 21 étapes de Jigsaw, Spiral et Saw X. |
| [rosterData.ts](../src/services/rosterData.ts) | 10 transpositions jouables et leurs personnages originaux. |
| [TheatreScene.tsx](../src/components/common/TheatreScene.tsx) | Association exacte d’une étape à son décor et à ses points d’inspection. |
| [preloadedData.ts](../src/services/preloadedData.ts) | Campagnes, dossiers et chronologie existants. |
| [REFERENCES_FRANCHISE.md](REFERENCES_FRANCHISE.md) | Sources documentaires déjà répertoriées ; les futures fiches visuelles doivent préciser la référence consultée. |
| [filmAssets.ts](../src/data/filmAssets.ts) | Manifeste du lot en cours : autorité pour les fichiers intégrés, leurs rattachements, variantes et statuts ; les quantités d’assets ne se déduisent pas du présent backlog. |

**Premier lot : INTÉGRÉ, FIDÉLITÉ À VÉRIFIER.** Le [bilan du lot 01](ASSET_LOT01_2026-12-14.md) recense 37 PNG : 28 récupérés et 9 nouveaux. Ils apparaissent dans quatre scènes et dans les deux dossiers explicitement associés à Amanda et John. Le manifeste distingue récupération, variantes, raccordement et références. Le nombre d’images ne mesure ni le nombre de sujets différents ni le nombre d’animations. Billy restait manquant à cette date après un blocage de sortie du service ; sa génération aboutit au lot 03.

**État après le lot 02 : 45 PNG, 12 collections, quatre scènes et quatre portraits canoniques.** Le [bilan du lot 02](ASSET_LOT02_2026-12-14.md) ajoute huit images de Saw I : portraits Adam/Gordon, pose assise d'Adam, magnétophone et trois calques, toilettes. Les points d'inspection ouvrent les objets associés ; la recette sur ordinateur et mobile est désormais réalisée. Les 28 fichiers récupérés sont déjà présents dans la même PR, sans duplication. Les pièces ne sont pas encore assemblées en animation et les réserves de contour/fidélité restent ouvertes. Les films suivants ne sont pas déclarés terminés par ce lot.

**État après le lot 03 : 61 PNG, 17 collections, six scènes et sept portraits canoniques.** Le [bilan du lot 03](ASSET_LOT03_2026-12-14.md) ajoute seize images de Saw I : trois portraits, les corps de Tapp/Sing, cinq éléments de Billy/tricycle, cinq objets de salle de bains et une vue du lieu sans personnages. Les fiches de Zep, Tapp et Sing rejoignent les sauvegardes existantes sans remplacer les profils modifiés. Les 60 PNG transparents et le fond RGB opaque restent des images statiques ; les pieds des deux nouveaux corps et plusieurs parties cachées sont reconstruits. Saw I n'est pas déclaré terminé.

**État après le lot 04 : 69 PNG, 19 collections, six scènes et sept portraits canoniques.** Le [bilan du lot 04](ASSET_LOT04_2026-12-14.md) ajoute huit images de Saw I : téléphone V60 fermé et ses deux éléments extérieurs, bracelet/cadenas/segment de chaîne, couvercle des toilettes et état ouvert du réservoir. Le décor de salle de bains devient explorable avec cinq repères visibles et trois objets hors champ, tout en conservant les indices de l’énigme. Les pièces restent statiques et sous revue ; les vues intérieures du téléphone ne sont pas inventées. Les 16 images du lot03, retrouvées seulement en local au début de cette reprise, sont conservées dans la même PR #6.

Dans la base auditée, les 68 scènes de films utilisent **67 fichiers de fond différents** : les étapes `needle-pit` et `furnace` de Saw II partagent `saw-ii-basement.jpg`. Les dix scènes du roster ont dix autres fonds. Ces **77 fonds pour 78 entrées** sont déjà présents ; leurs calques autonomes, leur fidélité aux films et leurs éventuelles variantes restent à établir. Ce comptage ne porte pas sur les autres campagnes originales ni sur les cinq décors génériques.

## 2. Contrat de production

| Catégorie | Livrable attendu | Critère de passage |
| --- | --- | --- |
| Personnage | Portrait, corps individuel, tenue et vue identifiés ; variantes lorsqu’elles sont réellement observées. | Identité, silhouette, visage, vêtement et proportions comparés à une référence précise. |
| Pièce visuelle | Un PNG transparent par élément utile : coque, attache visible, panneau, accessoire ou cadran. | Détourage propre, absence de fond peint, pas de halo, cadrage cohérent et parent/variante identifiés. |
| Prop | Objet entier isolé, et états graphiques nécessaires au jeu. | Lisible à l’échelle du jeu, rattaché à une scène, sélectionnable si l’interface le prévoit. |
| Lieu | Fond, premiers plans, éléments séparés et passages visibles. | Perspective, volumes visibles, éclairage et position des objets contrôlés sur la vue de référence. |
| Texture | Surface ou masque de matière utilisable par le rendu. | Taille et répétition adaptées ; les motifs importants ne sont pas inventés lors du remplissage. |
| HUD | Cadre, pictogrammes, chiffres, overlays, focus, états actif/inactif. | Texte lisible et indépendant de l’image, contraste, clavier/tactile et petits écrans vérifiés. |
| Animation / VFX | Séquence de frames, transformations de calques ou effet procédural explicitement distingués. | État d’entrée/sortie, ordre des calques et continuité visuelle vérifiés en jeu ; une pose seule n’est pas une animation. |

Le découpage demandé est **graphique**. Ce document décrit des calques et des images de fiction ; il ne spécifie ni plan réel, ni assemblage, ni cote, ni paramètre de fabrication. Les pivots, ordres de calques et échelles éventuellement consignés sont ceux du rendu numérique.

### Référence minimale avant validation visuelle

Pour chaque famille : film et édition, URL ou source consultable, plan/timecode ou numéro de capture, vue réellement observable, détails certains, parties masquées et écarts de l’asset. Une vue absente de la source reste une interprétation jusqu’à obtention d’une référence complémentaire. Les matériaux visibles, couleurs, usures et proportions s’évaluent sur la référence ; le réalisme d’une génération ne suffit pas à prouver sa fidélité.

### Statuts du backlog

- **EXISTANT — INTERPRÉTATION** : fond présent et utilisé dans le code, sans validation visuelle 1:1.
- **EN COURS** : récupération, génération, examen ou raccordement du premier lot.
- **À PRODUIRE / À COMPLÉTER** : besoin prévu ; retirer de cette liste uniquement ce que le manifeste et le rendu permettent de vérifier.
- **À VÉRIFIER** : identité, variante, lieu ou correspondance avec le film non établie.

Toutes les lignes de pièces/props ci-dessous sont **à produire ou à compléter**, sauf les éléments déjà comptabilisés dans le manifeste. Le fond lié dans chaque ligne est, lui, **existant — interprétation**.

## 3. Couverture des campagnes

| Film | Campagne | Étapes du code | Fonds différents | Roster associé |
| --- | --- | ---: | ---: | --- |
| F01 · Saw (2004) | `camp-saw-i` | 7 | 7 | 1 |
| F02 · Saw II (2005) | `camp-saw-ii` | 6 | 5 | 1 |
| F03 · Saw III (2006) | `camp-saw-iii` | 6 | 6 | 1 |
| F04 · Saw IV (2007) | `camp-saw-iv` | 6 | 6 | 1 |
| F05 · Saw V (2008) | `camp-saw-v` | 7 | 7 | 1 |
| F06 · Saw VI (2009) | `camp-saw-vi` | 7 | 7 | 1 |
| F07 · Saw VII / Saw: The Final Chapter (2010) | `camp-saw-vii` | 8 | 8 | 1 |
| F08 · Jigsaw (2017) | `camp-jigsaw` | 8 | 8 | 1 |
| F09 · Spiral (2021) | `camp-spiral` | 6 | 6 | 1 |
| F10 · Saw X (2023) | `camp-saw-x` | 7 | 7 | 1 |

**Total : 68 étapes filmiques + 10 étapes du roster.** La progression film par film ne vaut pas déclaration d’exhaustivité de la franchise.

## F01 — Saw (2004)

**Source :** [sawOneTwoData.ts](../src/services/sawOneTwoData.ts) · campagne `camp-saw-i` · 7 étapes.

**Personnages à produire / compléter.** Dossiers avec portraits : John Kramer, Amanda Young, Lawrence Gordon, Adam Stanheight, Zep Hindle, David Tapp et Steven Sing. Les cassettes nomment aussi Paul, Mark et Jeff. Les corps de Tapp/Sing sont des variantes statiques dont les jambes hors champ sont reconstruites ; les autres corps, tenues et animations restent à compléter après identification sur référence.

**Avancée du lot 02.** Les quatre dossiers disposent maintenant d'un portrait associé par ID exact. Adam possède aussi une pose assise statique, avec une frange claire à reprendre sur l'épaule et la manche gauche. Le magnétophone est disponible en vue complète et trois calques inspectables ; les toilettes sont un objet isolé. Leurs références et limites sont au manifeste. Les autres corps, états, lieux et animations de Saw I restent au backlog.

**Avancée du lot 03.** Billy est disponible en vue complète, avec la marionnette assise seule, le tricycle vide, la roue avant et le guidon. La salle de bains dispose de sa baignoire, d'un lavabo, d'un urinoir intact, d'une horloge et d'un luminaire isolés ; un fond sans personnages est consultable dans le dossier visuel. Le fond d'énigme et ses indices adaptés conservent leur propre disposition. Les nouveaux portraits apparaissent à l'atelier, dans le couloir et à l'appartement selon leurs liens explicites.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s1-bathroom` · 01 — Le bain | Salle de bain | La salle carrelée — [saw-i-bathroom.jpg](../public/theatre/saw-i-bathroom.jpg) | Restent : tuyaux et vannes autonomes, chaîne complète et ses raccords de scène, porte, boîte, clé et documents ; textures de carrelage et premier plan en couches. Baignoire, lavabo, urinoir, horloge, luminaire, magnétophone, téléphone fermé, bracelet/cadenas/segment de chaîne et deux états du réservoir sont au manifeste, sous revue. |
| `test-s1-bear-trap` · 02 — Le masque | Masque — `bear-trap` | La chambre scellée — [saw-i-apartment.jpg](../public/theatre/saw-i-apartment.jpg) | Coques et silhouette du masque, sangles, charnières visibles, rembourrage, boîtier du minuteur, cadran, aiguille, cadenas et clé ; vérifier chaque variante récupérée. |
| `test-s1-razor-wire` · 03 — Le grillage | Passage — `razor-wire` | Le passage grillagé — [saw-i-razor.jpg](../public/theatre/saw-i-razor.jpg) | Grillage en couches, segments de décor, rideau plastique, seuil, clavier, porte et registre ; relever la silhouette du lieu avant reconstruction. |
| `test-s1-flammable-jelly` · 04 — La chambre chaude | Chambre — `flammable-jelly` | Le local de chauffe — [saw-i-heat.jpg](../public/theatre/saw-i-heat.jpg) | Parois, sol, objets visibles et éclairage à relever ; conserver à part les props du local de chauffe actuel, sans les qualifier de décor du film. |
| `test-s1-drill-chair` · 05 — L’atelier | Fauteuil — `drill-chair` | L’atelier de la presse — [saw-i-workshop.jpg](../public/theatre/saw-i-workshop.jpg) | Chaise vide, dossier, assise, habillages latéraux, silhouettes des accessoires d’atelier et embouts visuels ; aucune cote ni description de montage. |
| `test-s1-shotgun-hallway` · 06 — Le couloir | Couloir — `shotgun-hallway` | Le couloir aux portes — [saw-i-corridor.jpg](../public/theatre/saw-i-corridor.jpg) | Portes, cadres, rideaux, conduits, lampe et accessoires scéniques fermés ; séparer les éléments d’avant-plan des portes inspectables. |
| `test-s1-zep-hostage` · 07 — L’appartement | Appartement et appel | L’appartement — [saw-i-zep.jpg](../public/theatre/saw-i-zep.jpg) | Téléphone, magnétophone, meuble, lampe, fenêtre, documents et accessoires individuels ; silhouettes des personnages à identifier sur référence. |

**Textures et HUD.** Carrelage, humidité, acier patiné, tissu et plastique des décors existants ; masque de sélection des objets, lecteur de microcassette, cadran et chiffres lisibles séparés. Les textures vieillies de la scène ne suffisent pas à établir celles du film.

**Animations et VFX.** Poses neutres des personnages, respiration, mouvements de regard, inspection d’un objet, lecture de cassette ; variations visuelles du masque et du minuteur après relevé des plans. Chaque image fixe récupérée reste déclarée statique.

**Point de reprise après le lot 04.** Saw I compte 61 PNG référencés. Le téléphone de la salle de bains, ses éléments extérieurs, le bracelet de Gordon, le cadenas, un segment de chaîne et les deux nouveaux éléments des toilettes sont désormais disponibles. Le panneau Explorer le décor donne un accès direct aux sanitaires visibles et aux objets hors champ. Restent notamment les autres corps et vues, les poses animées, le fauteuil complet et ses calques, le téléphone propre à l’appartement, les accessoires des scènes suivantes, le téléphone V60 ouvert après obtention d’une référence, les textures répétables et les premiers plans. Les pièces n’ont pas de montage animé validé. Le contrôle alpha sur fonds navigateur n’a pas justifié de remplacer Adam ou le haut-parleur par leurs nouvelles retouches ; leurs réserves de fidélité restent ouvertes.

## F02 — Saw II (2005)

**Source :** [sawOneTwoData.ts](../src/services/sawOneTwoData.ts) · campagne `camp-saw-ii` · 6 étapes.

**Personnages à produire / compléter.** Dossiers existants utiles au parcours : Amanda Young, John Kramer et Eric Matthews. Les cassettes nomment Michael, Addison, Obi et Gus. Les autres habitants et enquêteurs restent à inventorier à partir de références ; cette liste n’est pas le casting complet.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s2-death-mask` · 01 — L’entrée | Masque — `death-mask` | L’entrée scellée — [saw-ii-entry.jpg](../public/theatre/saw-ii-entry.jpg) | Coques de la variante, charnières visibles, attaches, rembourrage, timer, clé et écran de message ; relever leur apparence dans ce film. |
| `test-s2-needle-pit` · 02 — La réserve | Réserve — `needle-pit` | La réserve du sous-sol — [saw-ii-basement.jpg](../public/theatre/saw-ii-basement.jpg) | Contour de fosse, calques de remplissage graphique, accessoires isolés, clé, bacs et caisse ; version sans personnage pour compositing. |
| `test-s2-razor-box` · 03 — La boîte | Boîte — `razor-box` | La salle de bain — [saw-ii-bath.jpg](../public/theatre/saw-ii-bath.jpg) | Faces transparentes, cadres, couvercle, reflets, intérieur visuel et accessoire central ; ne pas confondre avec la boîte métallique du décor actuel. |
| `test-s2-furnace` · 04 — La chaudière | Four et chaufferie | La chaufferie — [saw-ii-basement.jpg](../public/theatre/saw-ii-basement.jpg) | Coque de four, porte, grilles et hublots, cadran, canalisations de décor ; lumière et chaleur rendues dans des calques distincts. |
| `test-s2-shotgun-peephole` · 05 — Le palier | Porte à œilleton | Le palier — [saw-ii-hall.jpg](../public/theatre/saw-ii-hall.jpg) | Porte, œilleton, serrure, encadrement, moquette et console ; accessoire scénique éventuel limité à son apparence extérieure documentée. |
| `test-s2-gas-house` · 06 — La maison | Maison et salon | Le salon scellé — [saw-ii-living.jpg](../public/theatre/saw-ii-living.jpg) | Fenêtres, volets, grilles, canapé, téléviseur, papiers et portes ; surfaces modulaires par pièce après relevé des références. |

**Textures et HUD.** Bois condamné, plâtre, carrelage, surfaces du sous-sol et écran CRT ; pictogrammes d’inspection, états du téléviseur et de la bande, surimpressions du compte à rebours. La réserve et la chaufferie partagent actuellement la même image de fond.

**Animations et VFX.** Portraits et poses de chaque sujet, portes et objets examinables, variations de lumière du téléviseur ; ouverture et fermeture purement graphiques des accessoires, sans déduire une mécanique à partir du sprite.

**Point de reprise.** Distinguer ce masque du masque de Saw I : aucune réutilisation de coque ou de silhouette sans comparaison visuelle.

## F03 — Saw III (2006)

**Source :** [sawThreeFourData.ts](../src/services/sawThreeFourData.ts) · campagne `camp-saw-iii` · 6 étapes.

**Personnages à produire / compléter.** Les étapes nomment Jeff, Kerry, Troy, Halden et Lynn ; le registre de référence mentionne John et Amanda. Créer une fiche d’identité visuelle par personnage et par tenue. `characterId` reste souvent `canon-john-kramer` : ce champ ne permet pas, seul, de choisir la personne représentée.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s3-freezer` · 01 — La chambre froide | Chambre froide | La chambre froide — [saw-iii-freezer.jpg](../public/theatre/saw-iii-freezer.jpg) | Parois givrées, porte, cadre, thermostat de décor, éclairage, brume et objets du lieu séparés. |
| `test-s3-angel` · 02 — Le harnais | Harnais — `angel` | La salle du harnais — [saw-iii-harness.jpg](../public/theatre/saw-iii-harness.jpg) | Silhouette du harnais, panneaux gauche/droite, attaches visibles, cadre de décor, chaînes graphiques et interface du timer. |
| `test-s3-rack` · 03 — Le chevalet | Chevalet — `rack` | La salle du treuil — [saw-iii-rack.jpg](../public/theatre/saw-iii-rack.jpg) | Socle, montants, habillages des supports, cadrans, porte et accessoires visibles ; pivots graphiques définis uniquement pour le rendu. |
| `test-s3-classroom` · 04 — La salle de classe | Salle de classe | La salle de classe — [saw-iii-classroom.jpg](../public/theatre/saw-iii-classroom.jpg) | Pupitres, tableau, porte, éclairages, papiers et accessoires suspendus en couches ; personnage isolé de l’environnement. |
| `test-s3-pig-vat` · 05 — La cuve | Cuve — `pig-vat` | La salle des cuves — [saw-iii-vat.jpg](../public/theatre/saw-iii-vat.jpg) | Bord et coque de cuve, passerelle, grilles, calques de surface et de premier plan, tuyaux de décor et objets inspectables. |
| `test-s3-shotgun-collar` · 06 — Le bureau | Collier et bureau | Le bureau — [saw-iii-office.jpg](../public/theatre/saw-iii-office.jpg) | Coque extérieure du collier, éléments de silhouette visibles, attaches, moniteur, pied, câbles de décor et minuterie ; variante à documenter. |

**Textures et HUD.** Givre, parois froides, métal du harnais, cuves, mobilier scolaire et bureau ; écrans du moniteur, indicateurs, chiffres du timer et calques de condensation distincts.

**Animations et VFX.** Idle des personnages, souffles et regards, variations lumineuses du moniteur, brume et givre, mouvements visuels des pièces validées. Prévoir des calques de premier plan pour conserver l’occlusion.

**Point de reprise.** Le collier, le harnais et le chevalet sont trois familles séparées. Un composant métallique générique ne constitue pas un remplacement validé pour ces trois silhouettes.

## F04 — Saw IV (2007)

**Source :** [sawThreeFourData.ts](../src/services/sawThreeFourData.ts) · campagne `camp-saw-iv` · 6 étapes.

**Personnages à produire / compléter.** Cassettes : Art, Cecil, Brenda, Morgan, Ivan et Matthews. Le dossier `canon-daniel-rigg` existe, mais son nom affiché est encore « SWAT Commander » ; valider le nom et les variantes avant création d’un sprite canonique. Les autres rôles restent à relever.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s4-mausoleum` · 01 — Le mausolée | Mausolée | Le mausolée — [saw-iv-mausoleum.jpg](../public/theatre/saw-iv-mausoleum.jpg) | Plaques, banc, accessoires de chaîne, pierre, porte, lampe et registres ; décor arrière et premier plan séparés. |
| `test-s4-knife-chair` · 02 — L’atelier | Chaise — `knife-chair` | L’atelier — [saw-iv-workshop.jpg](../public/theatre/saw-iv-workshop.jpg) | Dossier, assise, cadre, accoudoirs visuels et accessoires de scène ; contours relevés sur référence, sans schéma technique. |
| `test-s4-hair` · 03 — La chambre | Chambre — `hair` | La chambre — [saw-iv-bedroom.jpg](../public/theatre/saw-iv-bedroom.jpg) | Chaise et habillage de l’accessoire à relever, miroir, armoire, lampe, rideaux ; câble et cheveux éventuels comme éléments graphiques distincts. |
| `test-s4-spikes` · 04 — La chambre d’hôtel | Chambre — `spikes` | La chambre d’hôtel — [saw-iv-hotel.jpg](../public/theatre/saw-iv-hotel.jpg) | Silhouette du cadre, tiges décoratives, chaise, valise, télévision, porte et lumière ; vue générale sans sujet pour le montage visuel. |
| `test-s4-bedroom` · 05 — La chambre filmée | Chambre filmée — `bedroom` | La chambre filmée — [saw-iv-studio.jpg](../public/theatre/saw-iv-studio.jpg) | Lit et cadres de scène à relever, projecteur, bobines, écran, trépied et boîtes ; chaque objet reste un sprite autonome. |
| `test-s4-ice-blocks` · 06 — La plateforme | Plateforme — `ice-blocks` | La plateforme — [saw-iv-platform.jpg](../public/theatre/saw-iv-platform.jpg) | Blocs de glace, plateforme, silhouettes des suspensions, cadran, lampe et éléments de fond ; reflets et condensation en VFX séparés. |

**Textures et HUD.** Pierre, plaques, métal, moquette, murs de chambre, linge, surfaces de glace ; interfaces des bobines et du compteur, étiquettes séparées du décor.

**Animations et VFX.** Poses d’examen, mouvement visuel des bobines, variations des miroirs et des lumières, états de porte, reflet et condensation des blocs. Les effets ne doivent pas masquer les indices de l’énigme.

**Point de reprise.** Conserver les identifiants des étapes et distinguer les deux chambres : `spikes` et `bedroom` possèdent actuellement des décors différents.

## F05 — Saw V (2008)

**Source :** [sawFiveSevenData.ts](../src/services/sawFiveSevenData.ts) · campagne `camp-saw-v` · 7 étapes.

**Personnages à produire / compléter.** Dossiers : Mark Hoffman et Peter Strahm. Cassettes : Seth, Ashley, Charles, Brit et Mallick, ainsi qu’un groupe décrit comme cinq personnes. Compléter l’identité de chaque membre du groupe sur référence ; ne pas inventer le personnage manquant à partir de ce comptage.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s5-pendulum` · 01 — La salle des scellés | Pendule — `pendulum` | La salle des scellés — [saw-v-scelles.jpg](../public/theatre/saw-v-scelles.jpg) | Silhouette extérieure, support de scène, plateau, timer et éclairage à relever ; conserver les dossiers du décor actuel comme props d’adaptation. |
| `test-s5-collar-keys` · 02 — Le vestibule | Colliers et clés | Le vestibule — [saw-v-vestibule.jpg](../public/theatre/saw-v-vestibule.jpg) | Variantes de colliers, clés individuelles, crochets, accessoires de suspension graphiques, panneaux et portraits de groupe. |
| `test-s5-ceiling-jars` · 03 — La réserve | Bocaux suspendus | La réserve — [saw-v-reserve.jpg](../public/theatre/saw-v-reserve.jpg) | Bocaux vides et variantes visuelles, couvercles, reflets, supports de décor, seuils et objets d’inspection. |
| `test-s5-electric-bathtub` · 04 — La chaufferie | Baignoire — `electric-bathtub` | La chaufferie — [saw-v-chaufferie.jpg](../public/theatre/saw-v-chaufferie.jpg) | Baignoire, bord, habillages des appareils, cadrans et câbles décoratifs séparés ; aucune information de branchement. |
| `test-s5-blood-saws` · 05 — La salle de collecte | Collecte — `blood-saws` | La salle de collecte — [saw-v-collecte.jpg](../public/theatre/saw-v-collecte.jpg) | Cadres de scène, panneaux, récipients de décor, fenêtres du compteur et éléments de silhouette visibles ; effets de surface séparés. |
| `test-s5-water-cube` · 06 — Le réservoir | Cube d’eau | Le réservoir — [saw-v-reservoir.jpg](../public/theatre/saw-v-reservoir.jpg) | Panneaux transparents, cadre, reflets, niveau graphique, casque ou accessoires éventuels après relevé, jauges et moniteur. |
| `test-s5-glass-coffin` · 07 — Le couloir bas | Coffre de verre | Le couloir bas — [saw-v-couloir.jpg](../public/theatre/saw-v-couloir.jpg) | Cadre, parois, couvercle, sol, reflets et objets voisins ; vue et proportions propres à ce coffre à contrôler. |

**Textures et HUD.** Verre transparent et reflets, béton, métal des cadres, récipients et eau de décor ; interfaces de mesure, cases de collecte, index du timer et étiquettes d’objet.

**Animations et VFX.** Portraits et poses d’équipe, alternance des points d’attention, variations d’eau et reflets, états visuels des cadres et des portes. Vérifier la lisibilité des éléments transparents sur fond sombre.

**Point de reprise.** Cube d’eau et coffre de verre ont des identifiants et des scènes distincts. Leurs panneaux ne sont partageables qu’après vérification de leur aspect, de la vue et de l’échelle graphique.

## F06 — Saw VI (2009)

**Source :** [sawFiveSevenData.ts](../src/services/sawFiveSevenData.ts) · campagne `camp-saw-vi` · 7 étapes.

**Personnages à produire / compléter.** Dossiers : William Easton et Mark Hoffman. Cassettes : William, Debbie, Brent, Eddie et Simone. Les autres personnes des situations collectives restent à documenter. Prévoir des portraits et corps distincts pour les personnes visibles, sans réutiliser un seul personnage pour plusieurs places.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s6-oxygen` · 01 — La salle d’attente | Attente — `oxygen` | La salle d’attente — [saw-vi-attente.jpg](../public/theatre/saw-vi-attente.jpg) | Habillages d’appareils, tuyaux graphiques, sièges, timer, horloge et affiche ; relever le dispositif visible avant les variantes. |
| `test-s6-gallows` · 02 — Le bureau d’audit | Audit — `gallows` | Le bureau d’audit — [saw-vi-audit.jpg](../public/theatre/saw-vi-audit.jpg) | Structures de scène, supports et silhouettes d’accessoires, dossiers et éclairages ; personnes et premiers plans isolés. |
| `test-s6-carousel` · 03 — La rotonde | Manège — `carousel` | La rotonde — [saw-vi-rotonde.jpg](../public/theatre/saw-vi-rotonde.jpg) | Plateforme, sièges, dossiers, panneaux et numéros séparés, accès, lumières et extérieur des accessoires de scène. |
| `test-s6-steam-maze` · 04 — La chaufferie | Parcours — `steam-maze` | La chaufferie — [saw-vi-chaufferie.jpg](../public/theatre/saw-vi-chaufferie.jpg) | Conduits, parois, angles de couloir, cadrans, portes et nuages de vapeur ; VFX détachés des textures. |
| `test-s6-acid-latch` · 05 — Le laboratoire | Laboratoire — `acid-latch` | Le laboratoire — [saw-vi-laboratoire.jpg](../public/theatre/saw-vi-laboratoire.jpg) | Habillages du panneau, levier visuel, récipients scéniques fermés, paillasse, timer et étiquettes ; aucun contenu chimique détaillé. |
| `test-s6-pound-flesh` · 06 — La salle des comptes | Balance — `pound-flesh` | La salle des comptes — [saw-vi-comptes.jpg](../public/theatre/saw-vi-comptes.jpg) | Balance de décor, plateaux, boîtier d’affichage, tables, accessoires extérieurs et portraits des deux sujets. |
| `test-s6-bear-trap-2` · 07 — L’atelier | Masque, variante 2 | L’atelier — [saw-vi-atelier.jpg](../public/theatre/saw-vi-atelier.jpg) | Coque, attaches et minuteur propres à cette variante ; séparer les pièces nouvelles de toute réutilisation démontrée du pack Saw I. |

**Textures et HUD.** Papier et bureaux, métal des sièges, carreaux et conduits, surfaces de laboratoire ; UI de sélection, cadrans, chiffres et indicateurs du manège. Les six positions évoquées dans le code relèvent d’abord de son énigme.

**Animations et VFX.** Poses de groupe, transitions de sélection, rotation visuelle de décor, vapeur en calque, pulsation des indicateurs ; variante du masque référencée comme `bear-trap-2` à animer séparément après comparaison.

**Point de reprise.** La seconde version du masque ne reçoit pas automatiquement le pack de Saw I. Créer une relation de variante documentée dans le manifeste.

## F07 — Saw VII / Saw: The Final Chapter (2010)

**Source :** [sawFiveSevenData.ts](../src/services/sawFiveSevenData.ts) · campagne `camp-saw-vii` · 8 étapes.

**Personnages à produire / compléter.** Dossiers : Bobby Dagen, Mark Hoffman et Lawrence Gordon. Cassettes : Evan, Cale, Ryan, Brad, Dina et Suzanne. Les relations du dossier Bobby citent Joyce et Nina. Ces occurrences sont des pistes d’inventaire ; rattachement exact de chaque personne à chaque situation à valider.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-s7-horsepower` · 01 — Le garage | Garage — `horsepower` | Le garage — [saw-vii-garage.jpg](../public/theatre/saw-vii-garage.jpg) | Véhicule vu de l’extérieur, carrosserie, roues, siège, portes et outils de décor ; silhouettes par vue, sans mécanique interne. |
| `test-s7-silence` · 02 — Le théâtre | Théâtre — `silence` | Le théâtre — [saw-vii-theatre.jpg](../public/theatre/saw-vii-theatre.jpg) | Chaise, microphone ou accessoires sonores à relever, boîtier de mesure, timer, scène et rideaux. |
| `test-s7-lawnmower` · 03 — La cour arrière | Cour — `lawnmower` | La cour arrière — [saw-vii-cour.jpg](../public/theatre/saw-vii-cour.jpg) | Silhouettes d’accessoires de jardin, clôture, cabanon, sol et éclairage ; association à la scène du film à vérifier avant production. |
| `test-s7-spike-cage` · 04 — L’entrepôt | Cage — `spike-cage` | L’entrepôt — [saw-vii-entrepot.jpg](../public/theatre/saw-vii-entrepot.jpg) | Cadre, barreaux, panneaux, porte, silhouettes des éléments pointus et timer ; couches avant/arrière pour occlusion. |
| `test-s7-public-exec` · 05 — La place | Vitrine publique | La place — [saw-vii-place.jpg](../public/theatre/saw-vii-place.jpg) | Parois vitrées, supports, tables, affichage, reflets, silhouettes de passants et objets scéniques extérieurs. |
| `test-s7-brazen-bull` · 06 — Le hangar | Enceinte — `brazen-bull` | Le hangar — [saw-vii-hangar.jpg](../public/theatre/saw-vii-hangar.jpg) | Habillage extérieur de l’enceinte, panneaux, porte, socle et lumière ; intérieur et variantes à produire seulement après relevé. |
| `test-s7-impalement-wheel` · 07 — La galerie | Roue — `impalement-wheel` | La galerie — [saw-vii-galerie.jpg](../public/theatre/saw-vii-galerie.jpg) | Roue de scène, sections visibles, cadre et timer, avec pivots de rendu ; personnage et éléments d’avant-plan séparés. |
| `test-s7-wisdom-teeth` · 08 — Le cabinet | Cabinet — `wisdom-teeth` | Le cabinet — [saw-vii-cabinet.jpg](../public/theatre/saw-vii-cabinet.jpg) | Fauteuil, lampe, plateau couvert, miroir, lavabo, tiroirs et accessoires de scène documentés. |

**Textures et HUD.** Garage, pneus, métal et carrosserie, verre public, velours, palettes, cage, brique et cabinet ; overlay de son, affiches, compteurs et messages de sélection sans texte incrusté illisible.

**Animations et VFX.** Poses, marche d’entrée si nécessaire au rendu choisi, réactions du regard, accessoires de garage en couches, panneaux et silhouettes de cage, effets de lumière et son représenté à l’écran.

**Point de reprise.** Le code relie `lawnmower` à la cassette Cale et à une cour originale. Faire vérifier cette association avant de produire un personnage ou un décor présenté comme fidèle au film.

## F08 — Jigsaw (2017)

**Source :** [sawLegacyData.ts](../src/services/sawLegacyData.ts) · campagne `camp-jigsaw` · 8 étapes.

**Personnages à produire / compléter.** Dossier : Logan Nelson. Cassettes : Anna, Carly, Ryan, Mitch et Halloran. Vérifier les sujets, les variantes de tenue et la chronologie de chaque plan avant les sprites ; les textes existants sont des transpositions éditoriales.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-jg-bucket-heads` · 01 — La salle de tri | Coques — `bucket-heads` | La salle de tri — [saw-jg-tri.jpg](../public/theatre/saw-jg-tri.jpg) | Coques et variantes de surface, attaches visibles, clés éventuelles, chaînes graphiques et silhouettes de porte. |
| `test-jg-chain-hangers` · 02 — La grange | Suspensions — `chain-hangers` | La grange — [saw-jg-grange.jpg](../public/theatre/saw-jg-grange.jpg) | Chaînes de décor, cadres, sièges, accessoires de surface, poutres et timer ; portraits du groupe séparés. |
| `test-jg-poison-syringes` · 03 — L’infirmerie | Seringues et infirmerie | L’infirmerie — [saw-jg-infirmerie.jpg](../public/theatre/saw-jg-infirmerie.jpg) | Seringues comme accessoires fermés, étiquettes, plateau, flacons scéniques et armoire ; apparence uniquement, sans composition ni préparation. |
| `test-jg-leg-wire` · 04 — L’atelier de réparation | Câble — `leg-wire` | L’atelier de réparation — [saw-jg-atelier.jpg](../public/theatre/saw-jg-atelier.jpg) | Segments graphiques de câble, bobines, panneaux, trappe, plancher et accessoires visibles ; pas de schéma de cheminement réel. |
| `test-jg-silo` · 05 — Le silo | Silo | Le silo — [saw-jg-silo.jpg](../public/theatre/saw-jg-silo.jpg) | Parois, trémie, échelle, trappe, objets individuels et calques de grain ; tester la profondeur avec les premiers plans. |
| `test-jg-cycle` · 06 — Le hangar à machines | Machine — `cycle` | Le hangar à machines — [saw-jg-machines.jpg](../public/theatre/saw-jg-machines.jpg) | Coque, pièces de carrosserie et silhouette extérieure de machine, élévateur, bidons et panneau ; aucune transmission détaillée. |
| `test-jg-shotgun-keys` · 07 — Le vestiaire | Clés et vestiaire | Le vestiaire — [saw-jg-vestiaire.jpg](../public/theatre/saw-jg-vestiaire.jpg) | Clés individuelles, casiers, banc, étiquettes et accessoires scéniques fermés documentés par vue. |
| `test-jg-laser-collars` · 08 — La salle des dossiers | Colliers lumineux | La salle des dossiers — [saw-jg-dossiers.jpg](../public/theatre/saw-jg-dossiers.jpg) | Coques extérieures, attaches, écrans et calques lumineux ; faisceaux en VFX sans schéma optique. |

**Textures et HUD.** Bois de grange, paille, poussière, tôle, sacs, verre et métal des accessoires ; étiquettes, timers, pictogrammes de casiers et états des moniteurs. Traiter les effets lumineux comme VFX séparés.

**Animations et VFX.** Portraits, idle, poussière, volets de lumière, calques de grain, déplacements visuels d’accessoires et effets lumineux. Garder les accessoires opaques séparés des lueurs pour le compositing.

**Point de reprise.** Les chaînes, seringues, câbles et colliers constituent des familles d’assets distinctes. Les intitulés des scènes ne prouvent ni leur configuration ni leur association canonique.

## F09 — Spiral (2021)

**Source :** [sawLegacyData.ts](../src/services/sawLegacyData.ts) · campagne `camp-spiral` · 6 étapes.

**Personnages à produire / compléter.** Dossiers : William Schenk et Ezekiel Banks. Cassettes : Boswick, Fitch, Peter Dunleavy, Kara, Ezekiel et Zeke. Relier Ezekiel/Zeke au même dossier après vérification ; documenter les autres personnages manquants sans prétendre au casting complet.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-sp-tongue` · 01 — Le quai | Quai — `tongue` | Le quai — [saw-sp-quai.jpg](../public/theatre/saw-sp-quai.jpg) | Structures du quai, enseignes, chaînes et accessoires scéniques visibles, horloge et lumière ; silhouettes de personnages séparées. |
| `test-sp-finger` · 02 — Le vestiaire du commissariat | Vestiaire — `finger` | Le vestiaire du commissariat — [saw-sp-vestiaire.jpg](../public/theatre/saw-sp-vestiaire.jpg) | Habillages de l’accessoire à relever, supports, casiers, chaise, écran et timer ; aucune anatomie incorporée au prop. |
| `test-sp-skinning` · 03 — La savonnerie | Savonnerie — clé héritée `skinning` | La savonnerie — [saw-sp-savonnerie.jpg](../public/theatre/saw-sp-savonnerie.jpg) | Cuves, tables, étagères et accessoires du décor actuel ; famille canonique à vérifier avant génération d’un piège attribué à cette clé. |
| `test-sp-wax` · 04 — Le dépôt de cire | Dépôt — `wax` | Le dépôt de cire — [saw-sp-cire.jpg](../public/theatre/saw-sp-cire.jpg) | Plaques et blocs de cire, table, éléments suspendus extérieurs, caisse, lampe et effets de surface séparés. |
| `test-sp-shredder` · 05 — Le hall du commissariat | Hall — clé héritée `shredder` | Le hall du commissariat — [saw-sp-hall.jpg](../public/theatre/saw-sp-hall.jpg) | Habillages de machine fermée, panneaux, comptoir, casiers et débris de décor ; correspondance du lieu au film à vérifier. |
| `test-sp-puppet-strings` · 06 — La salle des scellés | Fils — `puppet-strings` | La salle des scellés — [saw-sp-scelles.jpg](../public/theatre/saw-sp-scelles.jpg) | Supports, fils graphiques, ombres, extérieur des accessoires et panneaux ; personnage détaché des fils pour le compositing. |

**Textures et HUD.** Carrelage de quai, signalisation, métal des casiers, surfaces de savonnerie, cire et rayonnages ; écran de message, bande audio, compteurs et HUD d’inspection par objet.

**Animations et VFX.** Poses d’enquête, lumière du métro, variations des écrans, poussière, états des accessoires et ombres des fils. Les mouvements de scène restent une représentation graphique.

**Point de reprise.** Audit prioritaire des correspondances `skinning`, `shredder` et `puppet-strings` : les titres et cassettes actuels ne doivent pas servir de preuve visuelle du film.

## F10 — Saw X (2023)

**Source :** [sawLegacyData.ts](../src/services/sawLegacyData.ts) · campagne `camp-saw-x` · 7 étapes.

**Personnages à produire / compléter.** Dossier : Cecilia Pederson ; la chronologie du code cite John et Amanda. Cassettes : Mark, Valentina, Diego, Mateo, Gabriela, « John, Leo », Cecilia et Parker. Les associations Mark/vacuum, Mateo/radiation, Gabriela/bone-crusher et la mention Leo nécessitent une vérification documentaire avant toute attribution canonique.

| Étape réelle du code | Famille à relever | Lieu / fond existant — interprétation | Pièces graphiques et props à compléter |
| --- | --- | --- | --- |
| `test-sx-vacuum` · 01 — La salle d’examen | Examen — `vacuum` | La salle d’examen — [saw-sx-examen.jpg](../public/theatre/saw-sx-examen.jpg) | Habillages d’appareil, tuyaux décoratifs, plateau, lampe et affichage ; identité du sujet et forme de l’accessoire à relever. |
| `test-sx-gigli` · 02 — Le bloc opératoire | Bloc — `gigli` | Le bloc opératoire — [saw-sx-bloc.jpg](../public/theatre/saw-sx-bloc.jpg) | Chaise ou table selon référence, supports extérieurs, plateau, accessoires scéniques et timer ; conserver les objets séparés. |
| `test-sx-pipebomb` · 03 — Le vestiaire du personnel | Vestiaire — `pipebomb` | Le vestiaire du personnel — [saw-sx-vestiaire.jpg](../public/theatre/saw-sx-vestiaire.jpg) | Accessoires scéniques fermés, bracelets et étiquettes ; seule leur apparence extérieure peut être décomposée, sans pièces internes ni paramètres. |
| `test-sx-radiation` · 04 — La salle d’imagerie | Imagerie — clé héritée `radiation` | La salle d’imagerie — [saw-sx-imagerie.jpg](../public/theatre/saw-sx-imagerie.jpg) | Appareil extérieur, support, écran, éclairage et mobilier ; sujet et famille exacte à vérifier avant production des variantes. |
| `test-sx-bone-crusher` · 05 — La pharmacie | Pharmacie — clé héritée `bone-crusher` | La pharmacie — [saw-sx-pharmacie.jpg](../public/theatre/saw-sx-pharmacie.jpg) | Accessoires extérieurs, armoire, boîtes, table, timer et lumières ; association canonique à résoudre avant le dessin détaillé. |
| `test-sx-blood-pit` · 06 — La cuve | Cuve — `blood-pit` | La cuve — [saw-sx-cuve.jpg](../public/theatre/saw-sx-cuve.jpg) | Cadre, plateau, bord, réservoir visuel, portes et calques de surface ; identification des deux personnages à vérifier. |
| `test-sx-gas-room` · 07 — Le local technique | Local — `gas-room` | Le local technique — [saw-sx-technique.jpg](../public/theatre/saw-sx-technique.jpg) | Parois, porte, panneaux, grilles, écrans et éléments de lumière ; éventuel brouillard produit comme effet graphique séparé. |

**Textures et HUD.** Surfaces de clinique, stores, linge, tôle et conduits, murs carrelés et sols humides ; moniteurs, compteurs, étiquettes et éléments de HUD à produire sans reprendre les formulaires fictifs comme documents du film.

**Animations et VFX.** Portraits et poses, clignotements d’écran, lumière de stores, mouvement visuel de portes, condensation et effets d’ambiance. Distinguer vues statiques, animation par transformation de calque et séquence de frames.

**Point de reprise.** Conserver les sept clés de sauvegarde existantes. Un éventuel correctif de nom ou de correspondance doit passer par les métadonnées et une migration maîtrisée, pas par un renommage silencieux des IDs.

## 4. Roster — dix transpositions, à conserver distinctes des scènes de films

**Source :** [rosterData.ts](../src/services/rosterData.ts). Le roster emploie cinq personnages originaux — Nadia, Théo, Suzanne, Malik et Claire — et dix salles inspirées des situations indexées F01–F10. Une proximité de thème ne justifie pas de remplacer automatiquement ces personnages par des personnages de film.

Les fonds ci-dessous existent. À compléter : portraits et corps des cinq personnages, props individuels propres à chaque salle, matières/overlays et animations d’inspection. Partager un asset avec un film seulement lorsque son apparence et son usage concordent ; conserver la provenance du partage.

| Film de rattachement | Étape du roster | Salle et fond existants | Personnage original / besoins prioritaires |
| --- | --- | --- | --- |
| F01 | `test-roster-01-bain` · 01 — Le bain | La salle carrelée — [roster-01-bain.jpg](../public/theatre/roster-01-bain.jpg) | Nadia : registre, clé, chaîne graphique, dalle et tuyau. |
| F02 | `test-roster-02-maison` · 02 — La maison au gaz | La maison scellée — [roster-02-maison.jpg](../public/theatre/roster-02-maison.jpg) | Théo : plan, grilles, volets, chaises et lampe. |
| F03 | `test-roster-03-congelateur` · 03 — Le congélateur | La chambre froide — [roster-03-congelateur.jpg](../public/theatre/roster-03-congelateur.jpg) | Suzanne : porte, thermomètre, caisses, givre et condensation. |
| F04 | `test-roster-04-mausolee` · 04 — Le mausolée | Le mausolée — [roster-04-mausolee.jpg](../public/theatre/roster-04-mausolee.jpg) | Malik : plaques, banc, registre, lampe et cierges. |
| F05 | `test-roster-05-cube` · 05 — Le cube d’eau | La chambre des pompes — [roster-05-cube.jpg](../public/theatre/roster-05-cube.jpg) | Claire : panneaux transparents, compteur, tuyaux et reflet. |
| F06 | `test-roster-06-manege` · 06 — Le manège | Le manège — [roster-06-manege.jpg](../public/theatre/roster-06-manege.jpg) | Nadia : plateforme, six sièges, plaques et projecteur. |
| F07 | `test-roster-07-cage` · 07 — La cage publique | La galerie publique — [roster-07-cage.jpg](../public/theatre/roster-07-cage.jpg) | Théo : vitre, cadre de cage, sièges, moniteurs et rubalise. |
| F08 | `test-roster-08-silo` · 08 — Le silo | Le silo à grains — [roster-08-silo.jpg](../public/theatre/roster-08-silo.jpg) | Suzanne : trémies, sacs, échelle, trappe et poussière. |
| F09 | `test-roster-09-temoin` · 09 — Le faux témoin | Le local de maintenance — [roster-09-metro.jpg](../public/theatre/roster-09-metro.jpg) | Malik : magnétophone, dossiers, signalisation et lampe. |
| F10 | `test-roster-10-machine` · 10 — La machine | La dernière salle — [roster-10-machine.jpg](../public/theatre/roster-10-machine.jpg) | Claire : habillage de machine, cadrans, porte, bâche et drain. |

## 5. Correspondances à vérifier avant une promesse de fidélité

Ces points signalent des **écarts ou ambiguïtés internes au code**, pas des corrections de canon déjà prouvées. Le relevé du film doit trancher avant de renommer ou d’illustrer un sujet.

| Point | État observé dans le code | Action de production |
| --- | --- | --- |
| Rôle de `characterId` | De nombreuses étapes ciblent John, Hoffman, Logan ou Cecilia alors que la cassette s’adresse à quelqu’un d’autre. | Distinguer narrateur/organisateur, personne montrée et identité du dossier dans la fiche d’asset. |
| Noms des salles | Les titres actuels décrivent des transpositions ; `drill-chair` s’affiche comme « L’atelier » et montre une presse sous housse. | Relever la scène de film séparément ; conserver un libellé clair pour le décor existant. |
| Rigg | L’ID `canon-daniel-rigg` porte le nom affiché « SWAT Commander ». | Vérifier le nom et la présentation avant le portrait. |
| Saw VII | La clé `test-s7-lawnmower` et sa cassette Cale ne prouvent pas le rattachement filmique. | Contrôler personnage, lieu, tenue et situation sur une référence précise. |
| Jigsaw | Les sujets et fautes des cassettes ont été réécrits pour des énigmes originales. | Ne pas transformer ces textes en fiches biographiques canoniques. |
| Spiral | `skinning` est associé à Peter Dunleavy et une savonnerie ; `shredder` à Ezekiel et un hall ; `puppet-strings` à Zeke et une salle des scellés. | Valider chaque association indépendamment de la clé de sauvegarde. |
| Saw X | Les correspondances Mark/vacuum, Mateo/radiation, Gabriela/bone-crusher et « John, Leo » figurent dans les cassettes. | Rechercher la preuve de nom et de situation ; conserver explicitement « à vérifier » tant qu’elle manque. |
| Chronologie et variantes | Le registre place Saw X entre I et II, mais l’inventaire est classé par film. | Attacher chaque tenue/accessoire à son film et à la scène ; ne pas déduire un état de personnage de l’ordre des dossiers. |
| Doublons visuels | Un même objet peut avoir plusieurs sorties générées et plusieurs angles. | Conserver une variante identifiable ; compter fichiers, sujets, pièces et séquences séparément. |

## 6. Ordre de continuation et critères de clôture d’un lot

1. **Reprendre le lot existant.** Récupérer les PNG, constater leur alpha, identifier ce qu’ils montrent, conserver les variantes et raccorder les seules associations vérifiées. Les images du masque et du fauteuil de Saw I sont le premier ensemble en cours.
2. **Compléter Saw I.** Réunir les références manquantes ; compléter personnages, objets et pièces isolées ; préparer les variantes de vue réellement nécessaires au rendu ; vérifier la cohérence avec les sept étapes.
3. **Poursuivre Saw II, puis III à X.** Pour chaque film, traiter d’abord les ambiguïtés de nom et de situation, puis la silhouette générale, les pièces, les props, le lieu, les surfaces et enfin les mouvements.
4. **Mettre à jour le manifeste.** Un chemin valide et un fichier présent sont nécessaires ; indiquer aussi référence, variante, type de fichier, statut de fidélité et rattachement à la scène. Garder les preuves de génération séparées des preuves de conformité au film.
5. **Vérifier dans le jeu.** Contrôler transparence, échelle, contraste, lisibilité du HUD, absence de débordement, sélection clavier/tactile, erreurs de chargement et progression entre deux étapes. Conserver les IDs et les sauvegardes.
6. **Clôturer seulement le périmètre réellement vérifié.** Un lot peut être intégré tout en restant à vérifier visuellement. Les mentions « complet », « animé » et « 1:1 validé » demandent chacune une preuve distincte. Ne pas convertir le nombre de fonds du Théâtre en taux de complétude de la franchise.

Les personnages, lieux ou pièges absents des 68 étapes restent une tâche de relevé complémentaire. Ce document permet de continuer le travail existant ; il n’écarte pas les manquants que de futures références mettront en évidence.
