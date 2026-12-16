# Carte du ciel

Générateur d'affiches du ciel étoilé : choisissez une date, une heure et un lieu (toutes les communes de France ou une grande ville du monde), et la page dessine les étoiles, constellations, planètes et la Lune telles qu'on les voyait à cet instant. Couleurs, épaisseur des traits et textes réglables ; export PDF A4/A3 ou PNG pour l'impression.

Calculs et catalogues : [d3-celestial](https://github.com/ofrohn/d3-celestial) d'Olaf Frohn (licence BSD 3-Clause, voir `lib/LICENSE`). Communes : [geo.api.gouv.fr](https://geo.api.gouv.fr).

## Carte des origines (`origines.html`)

On choisit les pays d'origine d'une personne : leurs vrais contours sont assemblés en un continent imaginaire, fusionné (côte commune, frontières en pointillés) ou en puzzle (une couleur par pays), avec des tailles réelles, égalisées ou entre les deux. Chaque pays se déplace à la souris ou au doigt. Mêmes formats d'impression, citation et signature que la carte du ciel.

Contours : [Natural Earth](https://www.naturalearthdata.com/) 1:50m, et 1:10m pour les petits pays et l'outre-mer (domaine public), simplifiés dans `data/pays/`. Rendu : [d3](https://d3js.org) v7 (licence ISC, `lib/LICENSE-d3v7`).

## L'œuvre d'une vie (`oeuvre.html`)

On saisit les moments d'une vie (date, éventuellement date de fin pour une période, émotion de très triste à très joyeux, importance de 1 à 5). Un algorithme déterministe les peint : le temps devient une spirale ou une rivière, un fil de fusain monte avec les joies et descend avec les peines, chaque moment devient un coup de pinceau (couleur et direction selon l'émotion, longueur, largeur et charge d'encre selon l'importance), les périodes deviennent des lavis. Cinq styles : encre et lavis, huile, constellation, cernes d'arbre et kintsugi, plus six mouvements d'art (abstraction géométrique, surréalisme, cubisme, futurisme, expressionnisme abstrait, champs colorés, pop art, art déco, art aborigène, pointillisme, papiers découpés). Sept compositions : spirale, rivière, saisons, décennies, relief, humeur, arbre. Larmes qui coulent pour les grandes peines, éclaboussures pour les grandes joies. Tout est calculé dans le navigateur.

Pinceaux et aquarelle : [p5.brush](https://github.com/acamposuribe/p5.brush) (version autonome, licence MIT, `lib/p5brush.js`, licence dans `lib/LICENSE-p5brush.md`).

Chaque œuvre a son **plan de lecture** (onglet au-dessus de l’aperçu, export PDF) : l’œuvre en filigrane, chaque moment repéré par une pastille numérotée, le fil du temps, et la clé du style.

## Architecture de « L’œuvre d’une vie »

Trois étages qui ne se connaissent pas : **adaptateurs → partition → styles**.

- Un adaptateur par source (`adaptVie`, `adaptCourse` pour une trace GPX) traduit la donnée brute en *partition* : des événements décrits par les mêmes canaux (`t`, `t2`, `intensite`, `valence`, `tension`, `direction`, `rupture`, `label`…), plus des graduations, des phases, un vocabulaire et une graine tirée de la donnée.
- Les styles ne lisent que la partition. Tout nouveau style marche sur toutes les sources, toute nouvelle source avec tous les styles.
- La trace GPX est lue dans le navigateur et n’est envoyée nulle part.
