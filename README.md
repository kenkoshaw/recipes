# Recipes

Personal recipe collection. Recipes start from online sources, then get adjusted over time while cooking — often with AI help. Every recipe is one Markdown file following the exact format below.

## Folders

| Folder | Contents |
|--------|----------|
| `bread/` | Bread and other yeasted/sourdough bakes |
| `breakfast/` | Breakfast dishes |
| `dinner/` | Main meals |
| `dessert/` | Desserts and sweet bakes |

## File naming and metadata

- **Filename**: lowercase kebab-case of the title, e.g. `dinner/beef-ragu.md`. No dates or prefixes in the repo.
- **When generating a recipe outside this repo** (e.g. a Claude chat download destined for `~/Downloads`): name it `recipe-<kebab-title>.md`, e.g. `recipe-beef-ragu.md`. The `recipe-` prefix marks it for intake.
- **`category` frontmatter field is mandatory**: one of `bread`, `breakfast`, `dinner`, `dessert`. It decides which folder the file lives in — the file is findable and fileable even if the filename gets mangled.
- No other file metadata (macOS tags, xattrs) — it doesn't survive GitHub. Everything lives in frontmatter.
- **Photos** (optional): live in `images/<recipe-slug>/`, lowercase kebab filenames, JPEG. Embed inline under the relevant method step with a relative path (`../images/<recipe-slug>/photo.jpg`) and a descriptive alt text.
  - **Strip all metadata** before committing — GPS location, camera, dates. The repo and site are public, and iPhone photos carry the home location.
  - **Max 400px on the long edge, JPEG quality 80, under 100KB each.**
  - `scripts/clean-images.sh` does all of this in place (needs `brew install exiftool`); run it on every new photo. The site build fails if any photo still has EXIF data.
- **`thumbnail` frontmatter field** (optional): the photo shown on recipe cards and at the top of the recipe page, as `../images/<recipe-slug>/photo.jpg`. Leave it out to fall back to the first photo in the file, or a category placeholder if there is none.

## Web app

`app/` is a phone-friendly web app over these files, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`. `scripts/build.mjs` parses each recipe into `_site/recipes.json` (it relies on the template's section names and the Index descriptors below), and a service worker caches everything so it works offline once opened. On iPhone: open in Safari → Share → Add to Home Screen.

Preview locally: `npm install && npm run serve`, then open http://localhost:8080.

Link straight to a category with `#/c/<category>`, e.g. https://kenkoshaw.github.io/recipes/#/c/bread.

### Timers on iPhone

Tap a time in a method step to start a timer. The countdown stays right after you leave the app, but a web app can't make a sound while it's closed or the phone is locked. To get an alarm on the lock screen, the app can also start each timer in the iPhone Clock app through a shortcut:

1. In the Shortcuts app, make a new shortcut called **Recipe Timer**.
2. Add one action, **Start Timer**, and set its duration to **Shortcut Input** seconds.
3. In the recipe app, answer **Use Clock timers** the first time you start a timer, or turn it on at the bottom of the home page.

Each timer then opens Shortcuts briefly; tap the back link at the top left to return. Cancelling a timer in the app doesn't cancel the Clock timer.

## Intake from Downloads

To file a downloaded recipe into this repo:

1. Find candidates: `.md` files in `~/Downloads` with a `recipe-` prefix or a `category:` frontmatter field.
2. Reformat to the template below if not already compliant.
3. Rename to kebab-case of the title (drop the `recipe-` prefix), move into the folder named by `category`.
   If it has a source URL, add its thumbnail (rule 10 below).
4. Add to the Index, commit, push, delete the Downloads copy.

## Instructions for AI

When creating or updating a recipe in this repo, follow these rules exactly:

1. **Use the template below** (also in [TEMPLATE.md](TEMPLATE.md)). Same sections, same order, no extra sections.
2. **At-a-glance line** directly under the title: `**Makes** … · **Total** … · **Active** …`.
3. **All quantities in grams**, in the Ingredients table. Where the source gives a spoon, count or ml amount, put that first and the grams in brackets: `2 tbsp (25g)`, `4 (~70g)`, `175ml (180g)`. Metric only: no cups, ounces, pounds, inches or °F.
4. **Restate grams inline and in bold in every method step** — never "add the sugar", always add the sugar (**150g**). The reader must never have to scroll back to the ingredients list. Where the table shows a spoon, count or ml amount, put it before the grams: 2 tbsp (**25g**) sugar. A bowl is the exception: refer to it by name only (rule 11).
5. **Method step format**: numbered, bold short action title with `· time`, then a blank line, then the description indented as part of the same list item. Fold doneness cues (foamy, doubled, internal temp) into the relevant step. Split a long description (more than about three sentences) into short paragraphs separated by a blank line, grouped as action, cue, then next action or warning.
   - **Write every time in a step as digits plus a unit** (`1 min`, `20 min`, `1 hr`, `2 hr`), never in words ("a minute", "one hour", "a full hour", "twenty minutes"). The web app only turns digit times into tap-to-start timers.
6. **Keep the original source URL** in the frontmatter if the recipe came from online.
7. **Tips section**: record any AI suggestions or techniques that were actually used.
8. **Adjustment Log**: when a recipe is changed, append a dated entry saying what changed and why. Never silently overwrite quantities without logging the change.
9. Put the file in the correct folder (`bread/`, `breakfast/`, `dinner/`, `dessert/`) and add it to the Index below.
10. **Thumbnail from the source link**: if the recipe came from a URL and has no `thumbnail` yet, take the recipe's main photo of the finished dish, save it as `images/<recipe-slug>/thumbnail.jpg`, run `scripts/clean-images.sh` on it, and set `thumbnail: ../images/<recipe-slug>/thumbnail.jpg`.
    - Start from the page's `og:image`, but check it: if it's a step shot, a comparison, or has text over it, use the recipe card's photo instead, following the page's link to the recipe itself if there is one (e.g. an article linking to its Tasty recipe).
    - Crop out logos, badges and text overlays.
    - Skip it if no page has a usable photo.
11. **Prepare bowls**: ingredients that go in at the same moment are grouped into a named bowl, prepared before step 1, so there are fewer dishes. Under `## Ingredients`, the first table lists only ingredients used on their own; each bowl follows as `### Aromatics bowl (step N)` with a table of its ingredients. Every ingredient appears once, either in the top table or in one bowl; if one is used in two places, give it one row per portion with the purpose in the name, e.g. `Caster sugar (for the yeast)`. Name each bowl so it explains itself and ends in "bowl" or "jug": `Dry mix bowl`, `Stock jug`, or `Mixer bowl` for a group weighed straight into the Kenwood. Leave bowls out for a recipe with nothing to group.
    - Steps refer to a bowl by its name only, with no contents or grams: `Tip in the aromatics bowl.` Ingredients used on their own keep their grams inline (rule 4). No step weighs the bowls; keep a prep step only for other prep, like lining a tin or soaking.
    - Assume the bowls, and the prep named in each ingredient row (cubed, diced, chopped, beaten, separated, patted dry), are done before step 1. Don't write a step that only does that prep: put the prep in the ingredient's name instead. Steps for equipment (lining a tin, heating the oven) stay, or fold into the step that needs them.
    - When a step needs a weight in a bowl, jug or pan that already holds something, say to put it on the scale and zero it first, so the number to hit comes straight from the ingredient list (e.g. "zero the scale with the sugar bowl on it, then add water until it reads **226g**"). Never ask the cook to note a container's weight.
    - Don't bowl anything that can't sit combined until its step, such as gelatin in water (it sets) or cream that must stay cold. Weigh those at the step instead.
12. **Versions**: when a recipe has variants (Brioche and Fast buns, Classic and Buttermilk scones), keep them in one file and the app shows a tab per version under the photo. List them in the frontmatter, `versions: [Brioche, Fast]`, and give each its own `## Ingredients (Brioche)`, `## Method (Brioche)` and optional `## Tips (Brioche)`. Start each version's Ingredients with its own `**Makes** … · **Total** … · **Active** …` line. A plain `## Tips` and the Adjustment Log are shared. If the file replaces older recipes, list their old file names in `aliases: [old-slug]` so old links and favourites still work.
13. **No self-raising flour or baking powder**: the kitchen keeps plain flour and bicarbonate of soda only, because bicarb keeps for years. Convert any recipe that uses them: self-raising flour ≈ plain flour + 1–1¼ tsp baking powder per 100g, and 1 tsp baking powder ≈ ¼ tsp bicarb + an acid. Choose an acid that fits the recipe: buttermilk or yoghurt in scones and soda breads, lemon juice in sweet bakes, vinegar where the flavour should stay neutral. Brown sugar, honey and cocoa already in the recipe count towards it; roughly ½–1 tsp lemon or vinegar per ¼ tsp bicarb. Don't round the bicarb up, since too much without enough acid tastes soapy. Add a note to work quickly once the wet goes in, and log the conversion with the original amounts.
14. **Unsalted butter only**: the kitchen keeps unsalted butter, never salted. Change every salted butter row to unsalted, keeping one row per portion (rule 11). Add the salt it would have brought, about 1.5% of the salted butter's weight, to that portion's bowl: add it to a salt row already there or add a fine salt row. In fillings and frostings use fine salt and mix it in well. Plain "butter" with no salt stated stays as it is. Log the conversion with the original amounts.
15. **No cake flour**: the kitchen keeps plain flour and cornflour, not cake flour. Swap cake flour for plain flour with 12.5% of its weight as cornflour (about 2 tbsp, 16g, per 125g), e.g. 200g cake flour → 175g plain + 25g cornflour. Keep both in the same bowl as the cake flour was, or group them into a flour bowl (rule 11). Log the conversion with the original amounts.
16. **Shopping list**: every recipe has a `## Shopping List` between the intro and `## Ingredients`, for comparing against groceries. The app shows it as a closed drop-down.
    - Table `| Item | Amount |`, one row per thing to buy, totalled across the top table and every bowl (e.g. bread flour for the tangzhong and the dough is one row). Use the plain shop name, without prep or purpose notes.
    - Round every amount **up** to the next 50: solids in g (`550g`), liquids in ml (`100ml`). A total under 10g or 10ml stays as the actual amount (`9g`, `~5ml`), since spices and extracts are bought in small jars. Liquids are milk, cream, buttermilk, oils, juices, vinegars, thin sauces like soy, and wine.
    - Things bought by the unit stay as a count: eggs, yeast sachets, stock cubes, lemons and limes, garlic as bulbs (`1 bulb` for up to 10 cloves), and tins or packs the recipe names by size (`1 × 400g tin`).
    - Leave out water, salt and pepper.
    - Optional ingredients go in with `(optional)` in the name.
    - Recipes with versions get one list per version: `## Shopping List (Brioche)`.
    - Update the list whenever an ingredient quantity changes.

## Recipe template

```markdown
---
title: Recipe Name
category: bread | breakfast | dinner | dessert
source: https://original-recipe-url.com (or "own recipe")
servings: 4
tags: [tag1, tag2]
last_made: YYYY-MM-DD
thumbnail: ../images/recipe-name/photo.jpg (optional)
---

# Recipe Name

**Makes** 4 servings · **Total** 1 hr 30 · **Active** 20 min

Optional one-line intro: what this is, key trade-off, link to a variant.

## Shopping List

| Item | Amount |
|------|--------|
| Ingredient one | 500g |
| Ingredient two | 400ml |
| Eggs | 2 |

## Ingredients

| Ingredient | Grams |
|------------|-------|
| Ingredient three | 10 |

### Dry mix bowl (step 1)

| Ingredient | Grams |
|------------|-------|
| Ingredient one | 500 |
| Ingredient two | 400 |

## Method

1. **Short action title** · 10 min

   Description of the step. Tip in the dry mix bowl. Every quantity not in a bowl is restated inline and bolded — never "add the sugar", always add the sugar (**150g**).

2. **Next action** · 5 min

   Add ingredient three (**10g**). Include the doneness cue for the step where useful (foamy, doubled, 88–90°C internal).

## Tips

- Tips from AI or own notes that were actually used, one per bullet.

## Adjustment Log

- YYYY-MM-DD: what changed and why (e.g. salt 12g → 10g, 12 too salty).
```

## Index

<!-- Add a link here when adding a recipe, under its category -->

**Bread**

- [Baguettes](bread/baguettes.md) — Overnight (12 hr fridge) or Same-day, no-knead tub folds, ice-tray steam
- [Burger Buns](bread/burger-buns.md) — Brioche (overnight prove option) or Fast (90 min)
- [Butter Rolls](bread/butter-rolls.md) — soft Japanese-style rolls, freezable
- [Flatbread](bread/flatbread.md) — no yeast, dry-pan cooked: Soft (milk and butter, 30 min rest) or Yoghurt (no rest, bicarb)
- [Milk Bread Cinnamon Rolls](bread/milk-bread-cinnamon-rolls.md) — tangzhong dough, cream cheese frosting, overnight option
- [Melon Pan](bread/melon-pan.md) — cookie-crust Japanese sweet bread, Kenwood-kneaded
- [New York-Style Bagels](bread/new-york-style-bagels.md) — same-day, boiled then baked, Kenwood-kneaded
- [Shokupan](bread/shokupan.md) — yudane milk bread, square lidded loaf, Kenwood-kneaded

**Breakfast**

- [Scones with Jam and Clotted Cream](breakfast/scones-with-jam-and-clotted-cream.md) — Classic or Buttermilk, Kenwood-rubbed butter
- [Crêpes](breakfast/crepes.md) — double-cream batter, optional toppings
- [Gazpacho](breakfast/gazpacho.md) — cold Andalusian tomato soup, cucumber garnish
- [Golden Diner Pancakes](breakfast/golden-diner-pancakes.md) — yeasted soured milk, oven-baked, honey-soy butter, berries

**Dinner**

- [Baked Camembert with Garlic Honey and Walnuts](dinner/baked-camembert-with-garlic-honey-and-walnuts.md) — sharing starter
- [Epic Chunky Beef and Mushroom Pie](dinner/epic-chunky-beef-and-mushroom-pie.md) — slow-cooked beef, porcini gravy, puff pastry lid
- [Gochujang Pork Belly Rice Bowl](dinner/gochujang-pork-belly-rice-bowl.md) — jeyuk-style sticky pork belly over short-grain rice
- [Honey Soy Baked Chicken Thighs](dinner/honey-soy-baked-chicken-thighs.md) — marinated, baked then broiled
- [Miso-Yoghurt Chicken Thighs with Crème Fraîche Miso Pasta](dinner/miso-yoghurt-chicken-thighs-with-creme-fraiche-miso-pasta.md) — charred miso-yoghurt thighs over a same-pan crème fraîche pasta
- [Quick Peri Peri Marinade](dinner/quick-peri-peri-marinade.md) — for 1kg chicken or veg
- [Rice Cooker Khao Man Gai](dinner/rice-cooker-khao-man-gai.md) — chicken cooked on seasoned rice, soy-oyster-miso sauce
- [Sicilian Prawn and Tomato Spaghetti](dinner/sicilian-prawn-and-tomato-spaghetti.md) — anchovy toast on the side
- [Swedish Meatballs](dinner/swedish-meatballs.md) — butter-basted, cream gravy, pomme purée, shop-bought lingonberry sauce and pickles
- [Tori-jaga](dinner/tori-jaga.md) — soy-braised chicken and potato, no mirin/sake

**Dessert**

- [Brown Butter Chocolate Chip Cookies](dessert/brown-butter-chocolate-chip-cookies.md) — half batch, coffee not milk
- [Brownies](dessert/brownies.md) — Tasty ultimate, 10-min egg beat + mid-bake drop
- [Grape Juice Ice Lollies](dessert/grape-juice-ice-lollies.md) — honey-softened, kid-friendly
- [Japanese Strawberry Cake](dessert/japanese-strawberry-cake.md) — water-bath sponge, whipped cream, optional gelatin
- [Mont Blanc](dessert/mont-blanc.md) — fresh chestnut cream, split sponge, whipped cream dome
- [Nutmeg & Ginger Apple Snaps](dessert/nutmeg-ginger-apple-snaps.md) — Fantastic Mr Fox cookies, step photos
- [White Fig Clafoutis](dessert/white-fig-clafoutis.md) — all-milk custard bake
- [Zwetschgendatschi](dessert/zwetschgendatschi.md) — German plum sheet cake, yeasted base, cinnamon streusel, 26cm square tin
