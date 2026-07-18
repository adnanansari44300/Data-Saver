/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rateToUSD: number; // exchange rate relative to USD
}

export interface SosContact {
  country: string;
  code: string; // ISO 2-letter code
  police: string;
  ambulance: string;
  fire: string;
  plugType: string[]; // e.g. ["A", "B", "G"]
  voltage: string; // e.g. "230V"
  frequency: string; // e.g. "50Hz"
  drivingSide: "Left" | "Right";
  safetyTip: string;
}

export interface Phrase {
  id: string;
  english: string;
  translation: string;
  phonetic: string;
  category: "greetings" | "dining" | "navigation" | "emergency" | "shopping";
}

export interface TranslationLanguage {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export interface UnitConverterValue {
  value: number;
  fromUnit: string;
  toUnit: string;
}

export interface SizeMapping {
  us: string;
  uk: string;
  eu: string;
  jp: string;
  au?: string;
}

export interface SizeTable {
  category: "Shoes" | "Tops" | "Bottoms";
  gender: "Men" | "Women";
  sizes: SizeMapping[];
}

export interface POI {
  id: string;
  name: string;
  category: "landmark" | "medical" | "police" | "transit" | "food";
  description: string;
  address: string;
  x: number; // 0-100 coordinate on map
  y: number; // 0-100 coordinate on map
  phone?: string;
  offlineTip: string;
}

export interface MapRoad {
  id: string;
  name: string;
  points: [number, number][]; // pairs of x,y percentage coords
}

export interface MapRegion {
  id: string;
  name: string;
  country: string;
  sizeMb: number;
  description: string;
  pois: POI[];
  roads: MapRoad[];
  riverPath?: string; // custom aesthetic SVG path for water
}

