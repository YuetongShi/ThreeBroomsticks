# 🍺 Papa's Three Broomsticks - Dev Notes

## 🧁 Ingredient Pool 
After digging through the Harry Potter books and classic Papa's games, I finally locked in the **`5 + 8 + 7`** ingredient matrix:
- **Drinks (5)**: `butter beer`, `gilly water`, `herbal tea`, `mulled mead`, `pumpkin juice`
- **Soft Toppings (4)**: `cream`, `honey drizzle`, `lollipop drizzle`, `mystery drizzle`
- **Hard Toppings (4)**: `chocolate crunch`, `cinnamon`, `earl grey zest`, `lemon zest`
- **Cakes (7)**: `caramel`, `chocolate`, `honey`, `lemon`, `scone`, `sugarplum`, `strawberry`

## 🧩 Design Challenges & Resolutions
- **Menu & Ingredient Balancing** ⚖️: Designing the 9 character orders in `customers.json` was surprisingly tricky because three constraints had to be satisfied simultaneously:
  1. **No duplicates**: Every customer's `(drink, soft topping, hard topping, cake)` combo must be unique.
  2. **Character fit**: Orders need to match each character's personality and lore (e.g., Ron with chocolate cake, McGonagall with Earl Grey zest).
  3. **Asset coverage**: Every single ingredient in the pool (including the newly added `strawberry` cake) should appear at least twice across all customer orders so no artwork goes to waste.
  - **Resolution** ✅: Decoupled all static character preferences into `customers.json` and standardized the ingredient enums in `order.js` for clean validation.

- **Screen Resolution & Layout Drift** 🖥️: Normal responsive CSS causes sprites to drift and misalign across different monitors and window sizes, while mobile portrait screens squish the UI completely.
  - **Resolution** ✅:
    1. Keep menu pages (`start.html`, `character.html`) full-screen responsive, while locking the crafting station inside a fixed **`16:9` aspect-ratio stage** (`.game-stage` in `game.css` using `min(100vw, 177.78vh)` and `min(100vh, 56.25vw)`) so all sprites stay pixel-aligned on any desktop resolution.
    2. Added `alert.js` to detect mobile portrait mode (`innerHeight > innerWidth`) and prompt users to rotate to landscape.
