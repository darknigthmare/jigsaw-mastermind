// Generated from docs/film-assets-manifest.json by scripts/sync-film-assets.mjs.
import type { FilmAsset, FilmAssetGroup } from '../types/filmAssets';
export type { FilmAsset, FilmAssetGroup, FilmId } from '../types/filmAssets';

export const FILM_ASSET_GROUPS: FilmAssetGroup[] = [
  {
    "id": "rbt",
    "title": "Le masque — Saw I",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bear-trap"
    ]
  },
  {
    "id": "drill-chair",
    "title": "L’atelier — Saw I",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-drill-chair"
    ]
  },
  {
    "id": "death-mask",
    "title": "Le masque de Vénus — Saw II",
    "filmId": "saw-ii",
    "sceneIds": [
      "test-s2-death-mask"
    ]
  },
  {
    "id": "bathroom-props",
    "title": "La salle de bains — accessoires",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  },
  {
    "id": "amanda-room-props",
    "title": "La chambre d’Amanda — accessoires",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bear-trap"
    ]
  },
  {
    "id": "amanda-i",
    "title": "Amanda — portrait de dossier",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bear-trap"
    ]
  },
  {
    "id": "john-i",
    "title": "John — portrait de dossier",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom",
      "test-s1-drill-chair"
    ]
  },
  {
    "id": "gordon-hacksaw",
    "title": "La scie de Gordon",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  },
  {
    "id": "tape-recorder",
    "title": "Magnétophone — vue et pièces",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  },
  {
    "id": "bathroom-fittings",
    "title": "Salle de bains — sanitaires",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  },
  {
    "id": "adam-i",
    "title": "Adam — portrait et pose",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  },
  {
    "id": "gordon-i",
    "title": "Gordon — portrait de dossier",
    "filmId": "saw-i",
    "sceneIds": [
      "test-s1-bathroom"
    ]
  }
];

export const FILM_ASSETS: FilmAsset[] = [
  {
    "id": "rbt-assembled",
    "title": "Piège à ours inversé — vue complète",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-assembled.png",
    "width": 1278,
    "height": 1230,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "396431d801f58a9fa1b869ccd0336d9239870d628fe809bfc6e8f336a2641a8c",
    "origin": "recovered",
    "originalFilename": "Piège à ours inversé, accessoire de cinéma.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-lower-jaw",
    "title": "Plaque inférieure",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-lower-jaw.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "a4e1cdb8063c6131b1baca0155cc6da2f4acdda19a9674e249de25e3996db2ce",
    "origin": "recovered",
    "originalFilename": "Plaque buccale inférieure en métal usé.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-upper-jaw",
    "title": "Plaque supérieure",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-upper-jaw.png",
    "width": 1742,
    "height": 903,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "5eb737bb5ea2620edd0d0f4a2ccd7084c6f3ccb70569cb065018f145f2b27486",
    "origin": "recovered",
    "originalFilename": "Plaque supérieure nervurée en métal usé.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-upright",
    "title": "Support vertical",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-upright.png",
    "width": 1024,
    "height": 1536,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "e53a46930be78c597886d7437ad22c0306db815fe9ef9f3bc4e354387a83c896",
    "origin": "recovered",
    "originalFilename": "Support vertical marron à boulons.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-side-arm",
    "title": "Bras latéral",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-side-arm.png",
    "width": 1024,
    "height": 1536,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "8602adb3bedab819c7eba582b76155bf7b833e7a75c8fbef54217ad2bc3e03f0",
    "origin": "recovered",
    "originalFilename": "Bras latéral articulé en métal patiné.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-headband",
    "title": "Arceau",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-headband.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "60fd6a4ae40585c3d7464909cc8960778c134d604e24a270fa7205e9a13b0a86",
    "origin": "recovered",
    "originalFilename": "Arceau métallique patiné à doublure grise.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-padding",
    "title": "Rembourrage",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-padding.png",
    "width": 1312,
    "height": 1199,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "aaad87fc56475dd1b762d0ea57f3406903ca97d3f70ba6c7a9627bf294d9a31c",
    "origin": "recovered",
    "originalFilename": "Rembourrage en mousse grise en arche.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-hose",
    "title": "Gaine tressée",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-hose.png",
    "width": 1278,
    "height": 1230,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "8315061e611f3057e9245d5eb19411f0ca64901b79bf3ce5cad09af69e20814d",
    "origin": "recovered",
    "originalFilename": "Tuyau métallique tressé courbé.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-rear-housing",
    "title": "Boîtier arrière",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-rear-housing.png",
    "width": 1310,
    "height": 1201,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "aa12d1532248fb0f1be1c220966cfba06c609eee9f476ec8a73526bebc4e9bbf",
    "origin": "recovered",
    "originalFilename": "Petit boîtier arrière en métal brun.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-padlock",
    "title": "Cadenas",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-padlock.png",
    "width": 1325,
    "height": 1187,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "8245d730aa3c8644c88db2aecdff12d927e2b35fdf3b64cc2e3f8626ead5349f",
    "origin": "recovered",
    "originalFilename": "Cadenas rectangulaire en laiton vieilli.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-key",
    "title": "Clé",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-key.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "c32297cee05a1b24a9adc3701e443e40c1e5bd53b97ebabaa2af6927f3150635",
    "origin": "recovered",
    "originalFilename": "Petite clé métallique plate sur fond transparent.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-gear",
    "title": "Roue dentée",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-gear.png",
    "width": 1335,
    "height": 1178,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "6a7628d7f32dcb289bc838a5f7a1145e2e1ba6f91f700c4fab91f43ab2a43832",
    "origin": "recovered",
    "originalFilename": "Roue dentée brune patinée.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-spring",
    "title": "Ressort",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-spring.png",
    "width": 1873,
    "height": 840,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "64ac556920cd327966e3382fa1a6f9307d3de9f14968fb358ed1ed8bc61a6555",
    "origin": "recovered",
    "originalFilename": "Ressort hélicoïdal brun patiné.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-timer",
    "title": "Minuteur — étude",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-timer.png",
    "width": 1240,
    "height": 1269,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise. Le cadran de la référence Propstore a été remplacé après tournage et ne valide pas le cadran du film.",
    "sha256": "813b3492612a21fea89f6069883da2dd0474085cd4ca31b8ab64f58ddc36213b",
    "origin": "recovered",
    "originalFilename": "Chronomètre vintage sur base carrée.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-clock-face",
    "title": "Cadran séparé — étude",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-clock-face.png",
    "width": 1240,
    "height": 1269,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise. Le cadran de la référence Propstore a été remplacé après tournage et ne valide pas le cadran du film.",
    "sha256": "d57b47d4e26805a92337af17a2312a20241b16d8b179c4aad5ead601ffa26459",
    "origin": "recovered",
    "originalFilename": "Cadran d’horloge sans aiguilles.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-long-hand",
    "title": "Grande aiguille",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-long-hand.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise. Le cadran de la référence Propstore a été remplacé après tournage et ne valide pas le cadran du film.",
    "sha256": "576cf2fcc13e7bb6b638802ef923dc690e9c85f2ba904677d492e07ad14f8766",
    "origin": "recovered",
    "originalFilename": "Aiguille d’horloge isolée sur fond transparent.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "rbt-short-hand",
    "title": "Petite aiguille",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "rbt",
    "src": "film-assets/saw-i/rbt-short-hand.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise. Le cadran de la référence Propstore a été remplacé après tournage et ne valide pas le cadran du film.",
    "sha256": "e1c5050f9ed869a093c8f89fe605c75b6e85555d941f64b8d25f441506a05a25",
    "origin": "recovered",
    "originalFilename": "Petite aiguille de montre patinée.png",
    "referenceIds": [
      "propstore-rbt-2004"
    ]
  },
  {
    "id": "drill-chair-collar",
    "title": "Collier métallique",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "drill-chair",
    "src": "film-assets/saw-i/drill-chair-collar.png",
    "width": 1774,
    "height": 887,
    "sceneIds": [
      "test-s1-drill-chair"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "75f872f0f4a736813260613b719f1406fa9cf5509db6ae097464e78ea9518f78",
    "origin": "recovered",
    "originalFilename": "Collier métallique gris-vert usé.png",
    "referenceIds": []
  },
  {
    "id": "drill-chair-tip-left",
    "title": "Embout — vue gauche",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "drill-chair",
    "src": "film-assets/saw-i/drill-chair-tip-left.png",
    "width": 2172,
    "height": 724,
    "sceneIds": [
      "test-s1-drill-chair"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "c2d48f8a9955f79588533ca39569622c5ea1717dc440e54694a1c761751fa559",
    "origin": "recovered",
    "originalFilename": "Embout de perceuse argenté.png",
    "referenceIds": []
  },
  {
    "id": "drill-chair-tip-right",
    "title": "Embout — vue droite",
    "filmId": "saw-i",
    "category": "trap-part",
    "groupId": "drill-chair",
    "src": "film-assets/saw-i/drill-chair-tip-right.png",
    "width": 2172,
    "height": 724,
    "sceneIds": [
      "test-s1-drill-chair"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "ca1589407bcffb2b6ffb626a50d997c768e5c4a8b4f47f157e068d31146a1cad",
    "origin": "recovered",
    "originalFilename": "Embout de perceuse argenté isolé.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-assembled",
    "title": "Masque de Vénus — vue complète",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-assembled.png",
    "width": 1199,
    "height": 1312,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "340396e62209afb0b47ad17cad20abbdb06e1f09d1da11f616b993284386f5a3",
    "origin": "recovered",
    "originalFilename": "Harnais en cuir et acier oxydé.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-shell-left",
    "title": "Coque — côté gauche",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-shell-left.png",
    "width": 1440,
    "height": 1092,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "d656f3280bfc197aa8da6345cd4cb21b2016fd9c7fdc642d882ea839ca7c9437",
    "origin": "recovered",
    "originalFilename": "Coque ovale en cuir et acier.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-shell-right",
    "title": "Coque — côté droit",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-shell-right.png",
    "width": 1440,
    "height": 1092,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "f6d5fa7e0bf2197703af3edd67f00d0998bc28f048648280971f2954cb86a43e",
    "origin": "recovered",
    "originalFilename": "Coque ovale en cuir patiné.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-harness",
    "title": "Harnais complet",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-harness.png",
    "width": 1312,
    "height": 1199,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "882b1610dd6092143308ecf163677e5ff654beb37a5d2acd3dbf20b05deea978",
    "origin": "recovered",
    "originalFilename": "Harnais d’épaule en cuir patiné.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-shoulder",
    "title": "Sangle d’épaule",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-shoulder.png",
    "width": 1440,
    "height": 1092,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "07302b2f68efee00d388a5bfe61fa1724c41847ab1ba346dcaf7a3600b003538",
    "origin": "recovered",
    "originalFilename": "Harnais d’épaule en cuir brun.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-side-cap",
    "title": "Ornement latéral",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-side-cap.png",
    "width": 1312,
    "height": 1199,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "7fbf8ffa71f98d5951c6647ad2139d5295ba17d3fe82b0fa7659df3d05422dc3",
    "origin": "recovered",
    "originalFilename": "Petit ornement latéral en métal usé.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-hinge",
    "title": "Charnière — reprise sans halo",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-hinge.png",
    "width": 1024,
    "height": 1536,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise.",
    "sha256": "ec64628c203afa8f1362b6c02c265b3d59f8d5a8401a940edbf615ddc5cf0275",
    "origin": "recovered",
    "originalFilename": "Sprite métallique sans halo, fond transparent.png",
    "referenceIds": []
  },
  {
    "id": "death-mask-hinge-variant",
    "title": "Charnière — première variante",
    "filmId": "saw-ii",
    "category": "trap-part",
    "groupId": "death-mask",
    "src": "film-assets/saw-ii/death-mask-hinge-variant.png",
    "width": 1024,
    "height": 1536,
    "sceneIds": [
      "test-s2-death-mask"
    ],
    "role": "variant",
    "reviewStatus": "review-needed",
    "notes": "Sprite récupéré du lot précédent. Proportions, angle et détails à confronter à une capture du film ; aucune validation 1:1 acquise. Variante conservée pour comparaison ; la reprise sans halo est préférée.",
    "sha256": "088f4053d26a38a4ba0c799d7de20dccbaeb23c416eabbeeb1820c71f50f7859",
    "origin": "recovered",
    "originalFilename": "Charnière d’épaule en bronze patiné.png",
    "referenceIds": []
  },
  {
    "id": "saw-i-play-me-microcassette",
    "title": "Microcassette « PLAY ME »",
    "category": "prop",
    "groupId": "bathroom-props",
    "notes": "Reconstruction de la microcassette observée dans la capture du film : boîtier clair, deux bobines blanches et texte PLAY ME. Halo extérieur corrigé. Source à faible résolution ; détail et proportions non certifiés 1:1.",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "filmId": "saw-i",
    "src": "film-assets/saw-i/saw-i-play-me-microcassette.png",
    "width": 1424,
    "height": 1105,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "sha256": "ef9a8f11f0b6a9bd7a4866a27a1aabc3e1664cae6071878759f14baf96fdd141",
    "origin": "generated"
  },
  {
    "id": "saw-i-crt-monitor",
    "title": "Téléviseur CRT — écran éteint",
    "category": "prop",
    "groupId": "amanda-room-props",
    "notes": "Reconstruction de la silhouette du téléviseur de la scène d’Amanda. Écran éteint prévu pour composition graphique. Commandes et profondeur peu lisibles dans la capture ; à vérifier.",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "filmId": "saw-i",
    "src": "film-assets/saw-i/saw-i-crt-monitor.png",
    "width": 1355,
    "height": 1160,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "sha256": "b469078d501f74cf74981464c973cd21d90f88c06865b0a38114651ae2a9e43c",
    "origin": "generated"
  },
  {
    "id": "saw-i-amanda-portrait",
    "title": "Amanda Young — portrait Saw I",
    "category": "character",
    "groupId": "amanda-i",
    "characterId": "canon-amanda-young",
    "notes": "Portrait de dossier, pose neutre reconstruite depuis le gros plan Saw2004. Cheveux longs et haut sombre de la référence. Pas de corps entier, pas d’animation ; ressemblance et silhouette à valider.",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "filmId": "saw-i",
    "src": "film-assets/saw-i/saw-i-amanda-portrait.png",
    "width": 1312,
    "height": 1199,
    "sceneIds": [
      "test-s1-bear-trap"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "sha256": "4a269b3f484c2572c5f93fa1cb7726bb5187adefc344c0f853b69d8e9eaa205c",
    "origin": "generated"
  },
  {
    "id": "saw-i-john-portrait",
    "title": "John Kramer — portrait Saw I",
    "category": "character",
    "groupId": "john-i",
    "characterId": "canon-john-kramer",
    "notes": "Portrait de dossier, pose redressée reconstruite à partir du plan de John à l’hôpital. T-shirt blanc ; éclairage neutralisé. La pose n’est pas une capture du film et la ressemblance reste à contrôler.",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "filmId": "saw-i",
    "src": "film-assets/saw-i/saw-i-john-portrait.png",
    "width": 1436,
    "height": 1095,
    "sceneIds": [
      "test-s1-bathroom",
      "test-s1-drill-chair"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "sha256": "c332cc244cd5e3c1bb8088948dff915acdfb1c5f65fc9126376c10082a43db01",
    "origin": "generated"
  },
  {
    "id": "saw-i-gordon-hacksaw",
    "title": "Scie de Gordon — vue complète",
    "category": "prop",
    "groupId": "gordon-hacksaw",
    "notes": "Reconstruction de l’accessoire photographié par Propstore : cadre long, poignée noire nervurée, lame étroite. Photo de l’objet de tournage, pas une validation pixel à pixel d’un plan du film.",
    "referenceIds": [
      "propstore-gordon-hacksaw-2004"
    ],
    "filmId": "saw-i",
    "src": "film-assets/saw-i/saw-i-gordon-hacksaw.png",
    "width": 1315,
    "height": 1196,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "primary",
    "reviewStatus": "review-needed",
    "sha256": "f0e75281012974510fba1370781602023c4ee5472a8a7c7dd812ceea48184c61",
    "origin": "generated"
  },
  {
    "id": "saw-i-hacksaw-frame",
    "title": "Scie de Gordon — cadre",
    "filmId": "saw-i",
    "category": "prop",
    "groupId": "gordon-hacksaw",
    "src": "film-assets/saw-i/saw-i-hacksaw-frame.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Pièce visuelle indépendante reconstruite à partir de la photo Propstore. Orientation proche de l’objet complet ; proportions et raccords de superposition restent à valider avant animation.",
    "sha256": "0423ece74896c5cc36fee31632b7449a46a69a026b061cde1bc312f83513c591",
    "origin": "generated",
    "referenceIds": [
      "propstore-gordon-hacksaw-2004"
    ]
  },
  {
    "id": "saw-i-hacksaw-handle",
    "title": "Scie de Gordon — poignée",
    "filmId": "saw-i",
    "category": "prop",
    "groupId": "gordon-hacksaw",
    "src": "film-assets/saw-i/saw-i-hacksaw-handle.png",
    "width": 1448,
    "height": 1086,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Pièce visuelle indépendante reconstruite à partir de la photo Propstore. Orientation proche de l’objet complet ; proportions et raccords de superposition restent à valider avant animation.",
    "sha256": "47e884c37e9b9882709dd8f2b26aeb4904bef1c97a83edf289b82cbc03b9bacd",
    "origin": "generated",
    "referenceIds": [
      "propstore-gordon-hacksaw-2004"
    ]
  },
  {
    "id": "saw-i-hacksaw-blade",
    "title": "Scie de Gordon — lame",
    "filmId": "saw-i",
    "category": "prop",
    "groupId": "gordon-hacksaw",
    "src": "film-assets/saw-i/saw-i-hacksaw-blade.png",
    "width": 1254,
    "height": 1254,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Pièce visuelle indépendante reconstruite à partir de la photo Propstore. Orientation proche de l’objet complet ; proportions et raccords de superposition restent à valider avant animation.",
    "sha256": "e4640cbc68899fc01545304c8da3d5592047dbf153346881209205e1869bbd31",
    "origin": "generated",
    "referenceIds": [
      "propstore-gordon-hacksaw-2004"
    ]
  },
  {
    "id": "saw-i-hacksaw-wingnut",
    "title": "Scie de Gordon — écrou",
    "filmId": "saw-i",
    "category": "prop",
    "groupId": "gordon-hacksaw",
    "src": "film-assets/saw-i/saw-i-hacksaw-wingnut.png",
    "width": 1536,
    "height": 1024,
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "role": "part",
    "reviewStatus": "review-needed",
    "notes": "Pièce visuelle indépendante reconstruite à partir de la photo Propstore. Orientation proche de l’objet complet ; proportions et raccords de superposition restent à valider avant animation.",
    "sha256": "9984650d92e577ed8f5a46893f156cb9cc55968d79eaacd9ed9aca1fc4c6349a",
    "origin": "generated",
    "referenceIds": [
      "propstore-gordon-hacksaw-2004"
    ]
  },
  {
    "id": "saw-i-tape-recorder",
    "title": "Magnétophone RN-305 — vue complète",
    "groupId": "tape-recorder",
    "category": "prop",
    "role": "primary",
    "referenceIds": [
      "icollector-recorder-2004"
    ],
    "notes": "Vue de face référencée à la photographie Premiere Props. Le modèle et l'usure sont visibles ; surfaces arrière non documentées, détail des inscriptions et proportions à contrôler.",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "filmId": "saw-i",
    "reviewStatus": "review-needed",
    "origin": "generated",
    "src": "film-assets/saw-i/saw-i-tape-recorder.png",
    "width": 1199,
    "height": 1312,
    "sha256": "3519308bf11bcc24460c2a4e399f44dc734ee99e935e608542b51586f7ffd797"
  },
  {
    "id": "saw-i-toilet",
    "title": "Toilettes de la salle de bains",
    "groupId": "bathroom-fittings",
    "category": "environment",
    "role": "primary",
    "referenceIds": [
      "looper-bathroom-2004"
    ],
    "notes": "Toilettes isolées d'une capture du film ; cœur, silhouette, siège gris et pied étroit observés. Détails de surface, dos et petit bord au contact du sol reconstruits ; dominante bleue neutralisée.",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "filmId": "saw-i",
    "reviewStatus": "review-needed",
    "origin": "generated",
    "src": "film-assets/saw-i/saw-i-toilet.png",
    "width": 1086,
    "height": 1448,
    "sha256": "d21643b7b1249d8195c7918d46971a51af808f8d7c9e5751c2b70b12656d3eab"
  },
  {
    "id": "saw-i-adam-portrait",
    "src": "film-assets/saw-i/saw-i-adam-portrait.png",
    "width": 1303,
    "height": 1207,
    "sha256": "d8981e78d0655e6d0e7f16902aa8a86f09b6cb0fdabf0eb57704b7d58efffbb3",
    "title": "Adam Stanheight — portrait, surchemise rayée",
    "groupId": "adam-i",
    "role": "primary",
    "characterId": "canon-adam-stanheight",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "notes": "Portrait individuel d’Adam en surchemise rayée, d’après la capture de Saw I. Visage, cheveux et tenue comparés visuellement ; détails fins reconstruits depuis une capture 160 px et épaules complétées. Deux retouches Imagegen améliorent marge et détourage. De très légères franges colorées à faible alpha subsistent : revue sur fond clair/sombre nécessaire. Ne constitue pas un corps animé ni une validation 1:1.",
    "filmId": "saw-i",
    "category": "character",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "reviewStatus": "review-needed",
    "origin": "generated"
  },
  {
    "id": "saw-i-gordon-portrait",
    "src": "film-assets/saw-i/saw-i-gordon-portrait.png",
    "width": 1372,
    "height": 1147,
    "sha256": "c61671d7a7770cac3ddf7ed10d011243c8ff058ef2ca5d566e1c914cd83d6614",
    "title": "Lawrence Gordon — portrait, chemise bleue",
    "groupId": "gordon-i",
    "role": "primary",
    "characterId": "canon-lawrence-gordon",
    "referenceIds": [
      "filmsite-saw2004"
    ],
    "notes": "Portrait individuel de Gordon en chemise bleue de Saw I. Capture source 160 px : détails fins et largeur des épaules reconstruits. Retouche Imagegen pour retirer la marque de joue ajoutée lors de la première génération ; peau intacte dans la sortie retenue. Légères franges colorées à faible alpha encore à valider sur fonds de contraste. Aucune certification 1:1.",
    "filmId": "saw-i",
    "category": "character",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "reviewStatus": "review-needed",
    "origin": "generated"
  },
  {
    "id": "saw-i-adam-seated",
    "src": "film-assets/saw-i/saw-i-adam-seated.png",
    "width": 1182,
    "height": 1330,
    "sha256": "009dc1c1ebfa4f09537b7f4cd26bd5f952f24ad7b8e73536df1d5c21a88639a1",
    "title": "Adam Stanheight — pose assise, t-shirt blanc",
    "groupId": "adam-i",
    "role": "variant",
    "characterId": "canon-adam-stanheight",
    "referenceIds": [
      "looper-bathroom-2004",
      "slashfilm-adam-recorder"
    ],
    "notes": "Pose individuelle assise d’Adam, t-shirt blanc et jean ; personnage isolé de la baignoire et du décor. Le plan de référence guide la silhouette générale, les mains et les jambes. Les petits détails, le pied masqué et l’extrémité basse partiellement occultée sont reconstruits ; la tête est plus redressée que dans le plan. Défaut visuel encore présent : frange blanche visible sur l’épaule/manche gauche et quelques contours bleus. Une retouche ciblée Imagegen n’a pas résolu le défaut ; candidat de retouche non retenu. Une pose unique, sans rig, frames d’animation ni placement validé dans la scène ; fidélité à valider.",
    "filmId": "saw-i",
    "category": "character",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "reviewStatus": "review-needed",
    "origin": "generated"
  },
  {
    "id": "saw-i-recorder-cassette-door",
    "title": "Volet de cassette du magnétophone",
    "groupId": "tape-recorder",
    "category": "prop",
    "role": "part",
    "referenceIds": [
      "icollector-recorder-2004"
    ],
    "notes": "Calque visuel indépendant du volet fermé. Inscription corrigée à partir de la référence. Raccords, occultation et géométrie d'assemblage à valider avant animation.",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "filmId": "saw-i",
    "reviewStatus": "review-needed",
    "origin": "generated",
    "src": "film-assets/saw-i/saw-i-recorder-cassette-door.png",
    "width": 1199,
    "height": 1312,
    "sha256": "246df6ec247056d02d0f73081ba1a01e8db1aa1572ad9f7ff08c2a32f8017c00"
  },
  {
    "id": "saw-i-recorder-lanyard",
    "title": "Dragonne du magnétophone",
    "groupId": "tape-recorder",
    "category": "prop",
    "role": "part",
    "referenceIds": [
      "icollector-recorder-2004"
    ],
    "notes": "Cordon isolé ; continuité des portions cachées reconstruite. Pose d'inspection distincte de la courbe exacte attachée au boîtier. Ce calque n'est pas encore un rig. Le rendu est contrôlé sur les fonds clair et sombre ; le contour reste à valider artistiquement.",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "filmId": "saw-i",
    "reviewStatus": "review-needed",
    "origin": "generated",
    "src": "film-assets/saw-i/saw-i-recorder-lanyard.png",
    "width": 1024,
    "height": 1536,
    "sha256": "0dab84ceefd8a0a84274048b127211afdbf8e1c8ab9690d40b29e67b84b12f28"
  },
  {
    "id": "saw-i-recorder-speaker-cover",
    "title": "Façade du haut-parleur du magnétophone",
    "groupId": "tape-recorder",
    "category": "prop",
    "role": "part",
    "referenceIds": [
      "icollector-recorder-2004"
    ],
    "notes": "Façade perforée isolée d'après la photographie. La densité de grille et les détails de surface sont reconstruits ; superposition et échelle non validées. Une fine frange claire persiste sur le bord supérieur malgré la retouche Imagegen ; nettoyage de contour encore nécessaire.",
    "sceneIds": [
      "test-s1-bathroom"
    ],
    "filmId": "saw-i",
    "reviewStatus": "review-needed",
    "origin": "generated",
    "src": "film-assets/saw-i/saw-i-recorder-speaker-cover.png",
    "width": 1254,
    "height": 1254,
    "sha256": "e485b7017a75fa27f31396188d5a84c7277724229c967e7b015f291e338b6dca"
  }
];

export function getFilmAssetsForScene(testId: string): FilmAsset[] {
  return FILM_ASSETS.filter(asset => asset.sceneIds.includes(testId));
}

export function getCharacterPortrait(characterId: string): FilmAsset | undefined {
  return FILM_ASSETS.find(asset => asset.category === 'character' && asset.role === 'primary' && asset.characterId === characterId);
}
