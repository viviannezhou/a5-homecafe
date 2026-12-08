import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-recipe-card',
  styleUrl: './recipe-card.css',
  templateUrl: './recipe-card.html',
})
export class RecipeCard {
  // the recipe this card shows, passed in by whichever page uses the card
  // (works for API recipes and saved recipes, since both have these fields)
  recipe = input.required<{ id: string; type: 'drink' | 'bite'; name: string; imageUrl: string }>();
}
