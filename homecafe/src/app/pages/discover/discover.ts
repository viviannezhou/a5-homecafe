import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CafeApiService } from '../../services/cafe-api';
import { RecipeData } from '../../data/recipe-data';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [FormsModule, RecipeCard],
  selector: 'app-discover',
  styleUrl: './discover.css',
  templateUrl: './discover.html',
})
export class Discover {
  // whether we're browsing drinks or bites
  mode = signal<'drink' | 'bite'>('drink');

  // the recipes currently shown as cards
  results = signal<RecipeData[]>([]);

  // true while waiting on the API, so we can show a loading message
  loading = signal(false);

  // what's typed in the search box
  query = '';

  // bite categories from TheMealDB that fit a cafe menu
  biteCategories = ['Dessert', 'Breakfast', 'Side', 'Starter', 'Vegetarian'];
  biteCategory = 'Dessert';

  constructor(private api: CafeApiService, private router: Router) {
    this.loadDefault();
  }

  // show the starting list for the current mode (all cafe drinks, or one bite category)
  loadDefault() {
    this.loading.set(true);
    let request = this.mode() === 'drink'
      ? this.api.getCafeDrinks()
      : this.api.getBitesByCategory(this.biteCategory);
    request.then((recipes) => {
      this.results.set(recipes);
      this.loading.set(false);
    });
  }

  // switch between drinks and bites, then clear the search and reload
  setMode(mode: 'drink' | 'bite') {
    this.mode.set(mode);
    this.query = '';
    this.loadDefault();
  }

  // pick a new bite category, then reload
  setCategory(category: string) {
    this.biteCategory = category;
    this.query = '';
    this.loadDefault();
  }

  // search the current mode by name (an empty search goes back to the starting list)
  search() {
    if (this.query.trim() === '') {
      this.loadDefault();
      return;
    }
    this.loading.set(true);
    let request = this.mode() === 'drink'
      ? this.api.searchDrinks(this.query)
      : this.api.searchBites(this.query);
    request.then((recipes) => {
      this.results.set(recipes);
      this.loading.set(false);
    });
  }

  // open a random recipe from the current mode
  surpriseMe() {
    if (this.mode() === 'drink') {
      // the drink API's random can return alcoholic drinks, so pick from the cafe list instead
      this.api.getCafeDrinks().then((drinks) => {
        let pick = drinks[Math.floor(Math.random() * drinks.length)];
        this.router.navigate(['/recipe', 'drink', pick.id]);
      });
    } else {
      this.api.getRandomBite().then((bite) => {
        this.router.navigate(['/recipe', 'bite', bite.id]);
      });
    }
  }
}
