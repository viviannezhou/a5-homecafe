// a recipe the user saved to My List, plus their own rating and note
export interface SavedRecipe {
  id: string;
  type: 'drink' | 'bite';
  name: string;
  imageUrl: string;
  status: 'want' | 'tried';
  reaction?: 'loved' | 'fine' | 'disliked';
  score?: number;
  note: string;
  savedAt: string; // ISO date string, since storage saves JSON text
}
