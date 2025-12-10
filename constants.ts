import { Stone, StoneCategory, Surface } from './types';

export const STONE_DATA: Stone[] = [
  // Granite
  { id: 'g-1', name: 'Black Galaxy', category: StoneCategory.Granite },
  { id: 'g-2', name: 'Alaska White', category: StoneCategory.Granite },
  { id: 'g-3', name: 'Tan Brown', category: StoneCategory.Granite },
  { id: 'g-4', name: 'Steel Grey', category: StoneCategory.Granite },
  { id: 'g-5', name: 'Imperial Red', category: StoneCategory.Granite },
  { id: 'g-6', name: 'Absolute Black', category: StoneCategory.Granite },
  
  // Marble
  { id: 'm-1', name: 'Statuario', category: StoneCategory.Marble },
  { id: 'm-2', name: 'Calacatta', category: StoneCategory.Marble },
  { id: 'm-3', name: 'Carrara White', category: StoneCategory.Marble },
  { id: 'm-4', name: 'Emperador Dark', category: StoneCategory.Marble },
  { id: 'm-5', name: 'Crema Marfil', category: StoneCategory.Marble },

  // Porcelain
  { id: 'p-1', name: 'White Gloss', category: StoneCategory.Porcelain },
  { id: 'p-2', name: 'Grey Matt', category: StoneCategory.Porcelain },
  { id: 'p-3', name: 'Wood Effect', category: StoneCategory.Porcelain },
  { id: 'p-4', name: 'Marble Look', category: StoneCategory.Porcelain },
];

export const SURFACES_LIST = [
  Surface.Floor,
  Surface.LeftWall,
  Surface.RightWall,
  Surface.BackWall,
  Surface.Countertop,
  Surface.Backsplash
];

export const MAX_FILE_SIZE_MB = 5;
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
