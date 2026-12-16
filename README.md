# Carte du ciel

Générateur d'affiches du ciel étoilé : choisissez une date, une heure et un lieu (toutes les communes de France ou une grande ville du monde), et la page dessine les étoiles, constellations, planètes et la Lune telles qu'on les voyait à cet instant. Couleurs, épaisseur des traits et textes réglables ; export PDF A4/A3 ou PNG pour l'impression.

Calculs et catalogues : [d3-celestial](https://github.com/ofrohn/d3-celestial) d'Olaf Frohn (licence BSD 3-Clause, voir `lib/LICENSE`). Communes : [geo.api.gouv.fr](https://geo.api.gouv.fr).

## Carte des origines (`origines.html`)

On choisit les pays d'origine d'une personne : leurs vrais contours sont assemblés en un continent imaginaire, fusionné (côte commune, frontières en pointillés) ou en puzzle (une couleur par pays), avec des tailles réelles, égalisées ou entre les deux. Chaque pays se déplace à la souris ou au doigt. Mêmes formats d'impression, citation et signature que la carte du ciel.

Contours : [Natural Earth](https://www.naturalearthdata.com/) 1:50m, et 1:10m pour les petits pays et l'outre-mer (domaine public), simplifiés dans `data/pays/`. Rendu : [d3](https://d3js.org) v7 (licence ISC, `lib/LICENSE-d3v7`).
