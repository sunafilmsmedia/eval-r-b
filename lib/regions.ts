import type { Region } from "./types";

export interface RegionWithLabel extends Region {
  // Direction du tooltip Leaflet pour éviter les chevauchements
  // entre marqueurs proches.
  labelDir: "top" | "bottom" | "left" | "right";
}

// Tous les secteurs couverts par l'équipe Roux et Bachand (Estrie — Sherbrooke).
export const REGIONS: RegionWithLabel[] = [
  { id: "sherbrooke",   name: "Sherbrooke",   lat: 45.4042, lng: -71.8929, labelDir: "top" },
  { id: "lennoxville",  name: "Lennoxville",  lat: 45.3667, lng: -71.8500, labelDir: "right" },
  { id: "magog",        name: "Magog",        lat: 45.2668, lng: -72.1465, labelDir: "bottom" },
  { id: "orford",       name: "Orford",       lat: 45.3190, lng: -72.2010, labelDir: "left" },
  { id: "north-hatley", name: "North Hatley", lat: 45.2833, lng: -71.9833, labelDir: "top" },
  { id: "waterville",   name: "Waterville",   lat: 45.2667, lng: -71.9000, labelDir: "right" },
  { id: "compton",      name: "Compton",      lat: 45.2333, lng: -71.8333, labelDir: "bottom" },
  { id: "coaticook",    name: "Coaticook",    lat: 45.1350, lng: -71.8020, labelDir: "bottom" },
  { id: "ayers-cliff",  name: "Ayer's Cliff", lat: 45.1750, lng: -72.0580, labelDir: "left" },
  { id: "windsor",      name: "Windsor",      lat: 45.5670, lng: -72.0000, labelDir: "top" },
];

// Centre approximatif pour la carte de fond (décorative).
export const REGION_CENTER: [number, number] = [45.33, -71.98];

// Bounds englobant tous les secteurs avec padding pour la carte interactive.
export const REGION_BOUNDS: [[number, number], [number, number]] = [
  [45.09, -72.28], // sud-ouest (englobe Coaticook et Ayer's Cliff)
  [45.60, -71.78], // nord-est (englobe Windsor et Sherbrooke)
];
