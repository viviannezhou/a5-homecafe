# A5
## Authors
Names: Vivianne Zhou

Emails: zhouvj@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

Angular 22 (a website), plus the idb-keyval library for saving to IndexedDB.


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

Go into the homecafe folder, run npm install, then run ng serve and open http://localhost:4200. It needs an internet connection since the recipes come from TheCocktailDB and TheMealDB APIs.


3. How long, in hours, did it take you to complete this assignment?

About 10 hours.


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

- Lecture 17 slides (A5 planning) and Prof Reid's example site: https://travislindenreid.github.io/recentBirds
- TheMealDB API docs: https://themealdb.com/documentation
- TheCocktailDB API docs: https://www.thecocktaildb.com/api.php
- Public APIs list: https://github.com/public-apis/public-apis
- Angular HttpClient guide: https://angular.dev/guide/http
- Angular signals guide: https://angular.dev/guide/signals
- idb-keyval (IndexedDB library): https://github.com/jakearchibald/idb-keyval
- Google Fonts (Playfair Display and Nunito): https://fonts.google.com
- Claude (Anthropic): I used Claude as a tutor. For each step it explained the concept (like signals, routing with parameters, and computed values) and gave me code with blanks, and I filled in the blanks myself (like the ingredient check, the bite search and lookup functions, the search request, the random pick for Surprise me, the Tried filter, the Rankings sort, and the phone layout CSS), then had it check my work. Example queries: asking how to write the search request so it picks drinks or bites based on the mode, asking where a blank went in the recipe card HTML, asking it to check my My List and ratings code, asking whether I was allowed to use a custom font for body text, and asking it to check my styles.css after changing the colors. It also helped me debug things like a missing < on my recipe card tag and a find-and-replace that left extra dashes in my CSS variables.
- GitHub Copilot: Copilot sometimes suggested code while I was typing. I only kept suggestions after checking that they made sense, and I used them a lot less than in earlier assignments.


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

During the Lecture 17 activity, I shared my plan with classmates, and they said the idea made sense and that the scope was doable in two weeks. Otherwise I worked alone.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)


### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

Home Café uses a soft café color scheme: a blush background, dusty rose buttons and links, strawberry milk pink tags, and plum text, all set as CSS variables in styles.css. Headings and the logo use Playfair Display, and body text uses Nunito so it stays easy to read. Other CSS properties used throughout include border-radius for pill-shaped buttons and rounded cards, box-shadow on cards and ranking items, and a dotted pink border under the header.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

The RecipeCard component (photo, Drink/Bite tag, and name, linking to the recipe page) is reused on the Discover page for every search result and on the My List page for the Want to try and Tried tabs. It works for both API recipes and saved recipes. The Header component, with the logo and nav, shows on every page.


9. pages.

There are three pages: Discover (browse and search recipes), Recipe detail (photo, ingredients, steps, and the save and rating buttons, at /recipe/drink/:id or /recipe/bite/:id), and My List (Want to try, Tried, and Rankings tabs). The header nav links Discover and My List, and every recipe card links to its detail page.


10. interactive feature(s).

On Discover, users can switch between Drinks and Bites, search by name, pick a bite category, or tap Surprise me for a random recipe. On a recipe page, they can save it to Want to try, or tap "I made it!" to rate it (Loved it / It was fine / Didn't like it, a score out of 10, and an optional note). My List updates right away, and Rankings sorts everything they've tried from highest to lowest score.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

Home Café gets all of its recipes from two public APIs, TheCocktailDB for drinks and TheMealDB for bites. It makes several different calls with parameters: searching by name (search.php?s=), loading all non-alcoholic drinks (filter.php?a=Non_Alcoholic), filtering bites by category (filter.php?c=), looking up a full recipe by id (lookup.php?i=), and getting a random bite (random.php). The drink search also filters out anything that isn't non-alcoholic, so the app keeps its café vibe. On top of the API, the user's Want to try list, ratings, and notes are saved to IndexedDB as a JSON string (using idb-keyval) and loaded again when the app opens, so their list is still there after a refresh. Together this turns a plain recipe search into a personal café menu, similar to how Beli lets you track and rank restaurants: users find something to make, save it for later, rate it after making it, and see their own rankings over time.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

I prioritized both responsive design and accessibility. Responsive design mattered because people usually browse recipes on a laptop but then follow them on their phone in the kitchen, so the site has to work well on both. The card grid fits as many columns as there's room for (about 2 on a phone and 5 or 6 on a laptop), the header stacks the logo above the nav on narrow screens, and the recipe page shows the photo next to the recipe on a laptop but stacks them on a phone. Accessibility mattered because when someone is cooking, their hands are busy and they might be using a keyboard, a screen reader, or just glancing at the screen. A "Skip to main content" link appears when a keyboard user presses Tab, every button and link has a thick visible focus outline, and buttons and inputs are at least 44px tall so they're easy to tap. For screen readers, every input has a real label, the Drinks/Bites and My List toggles use aria-pressed to say which one is on, save messages use role="status" so they're announced, every recipe photo has alt text, and Rankings uses an ordered list so the rank numbers are read out. The dusty rose was also chosen to be dark enough for white button text to pass contrast checks, and the steps use larger text so they're easier to follow while cooking.


## Demo
demo.mp4 timestamps: 0:00 Discover page with non-alcoholic drinks from the API, 0:03 searching for "smoothie", 0:15 switching to Bites and changing the category, 0:28 Surprise me opens a random recipe, 0:39 adding it to Want to try, 0:53 rating a recipe ("I made it!" with a reaction, score, and note), 1:20 rating a second recipe, 1:33 My List tabs (Want to try, Tried, Rankings sorted by score), 1:47 refreshing the page to show everything stays saved in IndexedDB, 1:55 responsive design in iPhone view (header, card grid, and recipe page stack for a phone), 2:44 keyboard accessibility (2:48 the Skip to main content link appears on Tab, then focus outlines on each button and input).
