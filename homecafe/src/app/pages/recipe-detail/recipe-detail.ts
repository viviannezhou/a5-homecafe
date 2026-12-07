import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CafeApiService } from '../../services/cafe-api';
import { RecipeData } from '../../data/recipe-data';

@Component({
  imports: [],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail {
  // the full recipe, or undefined while it's loading
  recipe = signal<RecipeData | undefined>(undefined);

  constructor(private route: ActivatedRoute, private api: CafeApiService) {
    // the URL looks like /recipe/drink/12345, so read the type and id from it
    let type = this.route.snapshot.paramMap.get('type');
    let id = this.route.snapshot.paramMap.get('id') ?? '';

    // look up the full recipe with the matching API
    if (type === 'drink') {
      this.api.getDrinkById(id).then((recipe) => this.recipe.set(recipe));
    } else {
      // blank 3
      this.api.getBiteById(id).then((recipe) => this.recipe.set(recipe));
    }
  }
}
