import type { Region } from "./types";

// Secteurs couverts par l'équipe Roux et Bachand : Sherbrooke et ses
// arrondissements, plus les municipalités dans un rayon d'environ 25 km.
// Utilisé en recherche/liste (plus de carte) — aucune coordonnée requise.
export const REGIONS: Region[] = [
  // Sherbrooke et arrondissements
  { id: "sherbrooke", name: "Sherbrooke (centre-ville)" },
  { id: "fleurimont", name: "Fleurimont" },
  { id: "lennoxville", name: "Lennoxville" },
  { id: "rock-forest", name: "Rock Forest" },
  { id: "deauville", name: "Deauville" },
  { id: "saint-elie-orford", name: "Saint-Élie-d'Orford" },
  { id: "brompton", name: "Bromptonville (Brompton)" },
  { id: "ascot", name: "Ascot" },
  { id: "mont-bellevue", name: "Mont-Bellevue" },
  // Municipalités environnantes (~25 km)
  { id: "ascot-corner", name: "Ascot Corner" },
  { id: "stoke", name: "Stoke" },
  { id: "saint-francois-xavier-brompton", name: "Saint-François-Xavier-de-Brompton" },
  { id: "saint-denis-brompton", name: "Saint-Denis-de-Brompton" },
  { id: "north-hatley", name: "North Hatley" },
  { id: "sainte-catherine-hatley", name: "Sainte-Catherine-de-Hatley" },
  { id: "hatley", name: "Hatley" },
  { id: "canton-hatley", name: "Canton de Hatley" },
  { id: "waterville", name: "Waterville" },
  { id: "compton", name: "Compton" },
  { id: "cookshire-eaton", name: "Cookshire-Eaton" },
  { id: "east-angus", name: "East Angus" },
  { id: "magog", name: "Magog" },
  { id: "omerville", name: "Omerville" },
  { id: "orford", name: "Orford (Canton d'Orford)" },
  { id: "racine", name: "Racine" },
  { id: "ayers-cliff", name: "Ayer's Cliff" },
];
