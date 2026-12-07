// one drink or bite from the API, cleaned up into the fields the app uses
export class RecipeData {
  id: string;
  name: string;
  imageUrl: string;
  type: 'drink' | 'bite';
  category: string;
  instructions: string;
  ingredients: { name: string; measure: string }[] = [];

  constructor(raw: any, type: 'drink' | 'bite') {
    this.type = type;

    // the two APIs use different field names for the same things
    if (type === 'drink') {
      this.id = raw.idDrink;
      this.name = raw.strDrink;
      this.imageUrl = raw.strDrinkThumb;
    } else {
      this.id = raw.idMeal;
      this.name = raw.strMeal;
      this.imageUrl = raw.strMealThumb;
    }

    // these only come back from a full lookup, so default to empty
    this.category = raw.strCategory ?? '';
    this.instructions = raw.strInstructions ?? '';

    // ingredients come as strIngredient1...strIngredient20, each with a matching strMeasure
    for (let i = 1; i <= 20; i++) {
      let name = raw['strIngredient' + i];
      let measure = raw['strMeasure' + i];
      if (name && name.trim() !== '') {
        this.ingredients.push({ name: name.trim(), measure: (measure ?? '').trim() });
      }
    }
  }
}
