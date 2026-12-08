import { Injectable, computed, signal } from '@angular/core';
import { get, set } from 'idb-keyval';
import { SavedRecipe } from '../data/saved-recipe';
import { RecipeData } from '../data/recipe-data';

@Injectable({
  providedIn: 'root',
})
export class MyListService {
  // every saved recipe; a signal so every page updates when it changes
  private list = signal<SavedRecipe[]>([]);

  // the three tabs on the My List page, worked out from the full list
  wantToTry = computed(() => this.list().filter((recipe) => recipe.status === 'want'));
  tried = computed(() => this.list().filter((recipe) => recipe.status === 'tried'));
  rankings = computed(() => [...this.tried()].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)));

  constructor() {
    // load the saved list from IndexedDB when the app opens
    get('myList').then((saved) => {
      if (saved) {
        this.list.set(JSON.parse(saved));
      }
    });
  }

  // save the whole list to IndexedDB as a JSON string
  private save() {
    set('myList', JSON.stringify(this.list()));
  }

  // the saved version of a recipe, or undefined if it isn't on My List
  find(type: string, id: string): SavedRecipe | undefined {
    return this.list().find((recipe) => recipe.type === type && recipe.id === id);
  }

  // add a recipe to Want to try
  addWantToTry(recipe: RecipeData) {
    this.remove(recipe.type, recipe.id);
    this.list.update((list) => [...list, {
      id: recipe.id,
      type: recipe.type,
      name: recipe.name,
      imageUrl: recipe.imageUrl,
      status: 'want',
      note: '',
      savedAt: new Date().toISOString(),
    }]);
    this.save();
  }

  // move a recipe to Tried with the user's rating and note
  rate(recipe: RecipeData, reaction: 'loved' | 'fine' | 'disliked', score: number, note: string) {
    this.remove(recipe.type, recipe.id);
    this.list.update((list) => [...list, {
      id: recipe.id,
      type: recipe.type,
      name: recipe.name,
      imageUrl: recipe.imageUrl,
      status: 'tried',
      reaction: reaction,
      score: score,
      note: note.trim(),
      savedAt: new Date().toISOString(),
    }]);
    this.save();
  }

  // take a recipe off My List
  remove(type: string, id: string) {
    this.list.update((list) => list.filter((recipe) => !(recipe.type === type && recipe.id === id)));
    this.save();
  }
}
