import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CafeApiService } from './services/cafe-api';
import { RecipeData } from './data/recipe-data';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // TEMPORARY: results for testing the API
  drinks = signal<RecipeData[]>([]);
  bites = signal<RecipeData[]>([]);

  constructor(private api: CafeApiService) {}

  // TEMPORARY: try one drink search and one bite search
  test() {
    this.api.searchDrinks('coffee').then((results) => this.drinks.set(results));
    this.api.searchBites('cake').then((results) => this.bites.set(results));
  }
}
