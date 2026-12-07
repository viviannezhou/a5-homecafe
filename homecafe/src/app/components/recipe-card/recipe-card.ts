import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecipeData } from '../../data/recipe-data';

@Component({
  imports: [RouterLink],
  selector: 'app-recipe-card',
  styleUrl: './recipe-card.css',
  templateUrl: './recipe-card.html',
})
export class RecipeCard {
  // the recipe this card shows, passed in by whichever page uses the card
  recipe = input.required<RecipeData>();
}
