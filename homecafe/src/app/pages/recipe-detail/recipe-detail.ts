import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CafeApiService } from '../../services/cafe-api';
import { MyListService } from '../../services/my-list';
import { RecipeData } from '../../data/recipe-data';

@Component({
  imports: [FormsModule],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail {
  // the full recipe, or undefined while it's loading
  recipe = signal<RecipeData | undefined>(undefined);

  // this recipe's spot on My List (undefined if it isn't saved)
  saved = computed(() => {
    let recipe = this.recipe();
    return recipe ? this.myList.find(recipe.type, recipe.id) : undefined;
  });

  // rating form fields
  reaction: 'loved' | 'fine' | 'disliked' = 'loved';
  score = 8;
  note = '';
  showRatingForm = signal(false);

  // shown for a moment after saving, so the user knows it worked
  message = signal('');

  constructor(private route: ActivatedRoute, private api: CafeApiService, public myList: MyListService) {
    // the URL looks like /recipe/drink/12345, so read the type and id from it
    let type = this.route.snapshot.paramMap.get('type');
    let id = this.route.snapshot.paramMap.get('id') ?? '';

    // look up the full recipe with the matching API
    if (type === 'drink') {
      this.api.getDrinkById(id).then((recipe) => this.recipe.set(recipe));
    } else {
      this.api.getBiteById(id).then((recipe) => this.recipe.set(recipe));
    }
  }

  // open the rating form, filled in with their old rating if they already rated it
  openRatingForm() {
    let saved = this.saved();
    if (saved?.status === 'tried') {
      this.reaction = saved.reaction ?? 'loved';
      this.score = saved.score ?? 8;
      this.note = saved.note;
    }
    this.showRatingForm.set(true);
  }

  // save to Want to try
  wantToTry(recipe: RecipeData) {
    this.myList.addWantToTry(recipe);
    this.showMessage('Added to Want to try');
  }

  // save the rating, which moves the recipe to Tried
  saveRating(recipe: RecipeData) {
    this.myList.rate(recipe, this.reaction, this.score, this.note);
    this.showRatingForm.set(false);
    this.showMessage('Rating saved to My List');
  }

  // take it off My List
  remove(recipe: RecipeData) {
    this.myList.remove(recipe.type, recipe.id);
    this.showMessage('Removed from My List');
  }

  // show a short message, then clear it after 3 seconds
  private showMessage(text: string) {
    this.message.set(text);
    setTimeout(() => this.message.set(''), 3000);
  }
}
