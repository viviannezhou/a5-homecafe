import { Component, signal } from '@angular/core';
import { CafeApiService } from '../../services/cafe-api';
import { RecipeData } from '../../data/recipe-data';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [RecipeCard],
  selector: 'app-discover',
  styleUrl: './discover.css',
  templateUrl: './discover.html',
})
export class Discover {
  // the recipes currently shown as cards
  results = signal<RecipeData[]>([]);

  constructor(private api: CafeApiService) {
    // start by showing all the non-alcoholic drinks
    this.api.getCafeDrinks().then((drinks) => this.results.set(drinks));
  }
}
