import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MyListService } from '../../services/my-list';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [RouterLink, RecipeCard],
  selector: 'app-my-list',
  styleUrl: './my-list.css',
  templateUrl: './my-list.html',
})
export class MyList {
  // which tab is open
  tab = signal<'want' | 'tried' | 'rankings'>('want');

  // labels for each reaction
  reactionLabels = { loved: 'Loved it', fine: 'It was fine', disliked: "Didn't like it" };

  constructor(public myList: MyListService) {}
}
