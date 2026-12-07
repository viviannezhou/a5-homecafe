import { Routes } from '@angular/router';
import { Discover } from './pages/discover/discover';
import { RecipeDetail } from './pages/recipe-detail/recipe-detail';
import { MyList } from './pages/my-list/my-list';

export const routes: Routes = [
  { path: '', component: Discover },
  // :type is "drink" or "bite", and :id is the recipe's id from the API
  { path: 'recipe/:type/:id', component: RecipeDetail },
  { path: 'my-list', component: MyList },
  // any unknown URL goes back to Discover
  { path: '**', redirectTo: '' },
];
