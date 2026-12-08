import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { RecipeData } from '../data/recipe-data';

@Injectable({
  providedIn: 'root',
})
export class CafeApiService {
  // both APIs use the free test key "1" in the URL
  private drinkUrl = 'https://www.thecocktaildb.com/api/json/v1/1/';
  private biteUrl = 'https://www.themealdb.com/api/json/v1/1/';

  constructor(private http: HttpClient) {}

  // send a GET request and get the JSON back as a promise (like A3's sendRequestToExpress)
  private get(url: string): Promise<any> {
    return firstValueFrom(this.http.get(url));
  }

  // search drinks by name, keeping only non-alcoholic ones for the cafe vibe
  searchDrinks(query: string): Promise<RecipeData[]> {
    return this.get(this.drinkUrl + 'search.php?s=' + encodeURIComponent(query)).then((data) => {
      let drinks = data.drinks ?? []; // the API sends null when nothing matches
      return drinks
        .filter((drink: any) => drink.strAlcoholic === 'Non alcoholic')
        .map((drink: any) => new RecipeData(drink, 'drink'));
    });
  }

  // search bites (food) by name
  searchBites(query: string): Promise<RecipeData[]> {
    return this.get(this.biteUrl + 'search.php?s=' + encodeURIComponent(query)).then((data) => {
      let bites = data.meals ?? []; // the API sends null when nothing matches
      return bites.map((bite: any) => new RecipeData(bite, 'bite'));
    });
  }

  // all non-alcoholic drinks (the default list on the Discover page)
  getCafeDrinks(): Promise<RecipeData[]> {
    return this.get(this.drinkUrl + 'filter.php?a=Non_Alcoholic').then((data) => {
      let drinks = data.drinks ?? [];
      return drinks.map((drink: any) => new RecipeData(drink, 'drink'));
    });
  }

  // bites in one category, like "Dessert" or "Breakfast"
  getBitesByCategory(category: string): Promise<RecipeData[]> {
    return this.get(this.biteUrl + 'filter.php?c=' + encodeURIComponent(category)).then((data) => {
      let meals = data.meals ?? [];
      return meals.map((meal: any) => new RecipeData(meal, 'bite'));
    });
  }

  // one random bite with its full recipe
  getRandomBite(): Promise<RecipeData> {
    return this.get(this.biteUrl + 'random.php').then((data) => {
      return new RecipeData(data.meals[0], 'bite');
    });
  }

  // get one drink's full recipe by its id
  getDrinkById(id: string): Promise<RecipeData | undefined> {
    return this.get(this.drinkUrl + 'lookup.php?i=' + id).then((data) => {
      return data.drinks ? new RecipeData(data.drinks[0], 'drink') : undefined;
    });
  }

  // get one bite's full recipe by its id
  getBiteById(id: string): Promise<RecipeData | undefined> {
    return this.get(this.biteUrl + 'lookup.php?i=' + id).then((data) => {
      return data.meals ? new RecipeData(data.meals[0], 'bite') : undefined;
    });
  }
}