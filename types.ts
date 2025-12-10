export enum StoneCategory {
  Granite = 'Granite',
  Marble = 'Marble',
  Porcelain = 'Porcelain'
}

export interface Stone {
  id: string;
  name: string;
  category: StoneCategory;
}

export enum Surface {
  Floor = 'Floor',
  LeftWall = 'Left Wall',
  RightWall = 'Right Wall',
  BackWall = 'Back Wall',
  Countertop = 'Countertop',
  Backsplash = 'Backsplash'
}

export interface VisualizationState {
  originalImage: File | null;
  originalPreviewUrl: string | null;
  generatedImage: string | null;
  selectedCategory: StoneCategory;
  selectedStoneId: string;
  selectedSurfaces: Surface[];
  isGenerating: boolean;
  error: string | null;
}
