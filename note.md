# 🍺 Papa's Three Broomsticks - Dev Notes

---
## 🧁 Ingredient Pool 
After digging through the Harry Potter books and classic Papa's games, I finally locked in the **`5 + 8 + 7`** ingredient matrix:
- **Drinks (5)**: `butter beer`, `gilly water`, `herbal tea`, `mulled mead`, `pumpkin juice`
- **Soft Toppings (4)**: `cream`, `honey drizzle`, `lollipop drizzle`, `mystery drizzle`
- **Hard Toppings (4)**: `chocolate crunch`, `cinnamon`, `earl grey zest`, `lemon zest`
- **Cakes (7)**: `caramel`, `chocolate`, `honey`, `lemon`, `scone`, `sugarplum`, `strawberry`

---
## 🧩 Design Challenges & Resolutions
- **Menu & Ingredient Balancing ( Core Non-Technical Challenge)**: Designing the 9 character orders in `customers.json` was surprisingly tricky because three constraints had to be satisfied simultaneously:
  1. **No duplicates**: Every customer's `(drink, soft topping, hard topping, cake)` combo must be unique.
  2. **Character fit**: Orders need to match each character's personality and lore (e.g., Ron with chocolate cake, McGonagall with Earl Grey zest).
  3. **Asset coverage**: Every single ingredient in the pool (including the newly added `strawberry` cake) should appear at least twice across all customer orders so no artwork goes to waste.<br><br/>
  - **Resolution**: Decoupled all static character preferences into `customers.json` and standardized the ingredient enums in `order.js` for clean validation.<br><br/>

- **Screen Resolution & Layout Drift**: Normal responsive CSS causes sprites to drift and misalign across different monitors and window sizes, while mobile portrait screens squish the UI completely.<br><br/>
  - **Resolution**:
    1. Keep menu pages (`start.html`, `character.html`) full-screen responsive, while locking the crafting station inside a fixed **`16:9` aspect-ratio stage** (`.game-stage` in `game.css` using `min(100vw, 177.78vh)` and `min(100vh, 56.25vw)`) so all sprites stay pixel-aligned on any desktop resolution.
    2. Added `alert.js` to detect mobile portrait mode (`innerHeight > innerWidth`) and prompt users to rotate to landscape.<br><br/>
- **Time & State Ownership (`Day` vs. `Order`)**:
  - **Initial Bottleneck**: Originally planned to let the `Day` class track when each customer leaves and split the two waiting phases (waiting to order vs. waiting for food). However, passing timestamps back and forth between `Day`, `takeOrder()`, and `Order` created messy cross-class coupling.<br><br/>
  - **Resolution**: Separated responsibilities cleanly — `Day` acts strictly as a scheduler/spawner that releases customers over time, while each `Customer` (and their `Order`) owns and records its own timestamps (`arriveTime`, `takeTime`, `serveTime`) to calculate the waiting score independently.<br><br/>
- **Architecture & OOP Class Boundaries (Core Technical Challenge)**:
  - **Bottleneck**: Figuring out which classes are actually needed, defining single responsibilities for each class, and mapping out composition relationships. Initially planned to create a dedicated `Customer` class, only to realize it contained pure static attributes with zero methods/behavior.<br><br/>
  - **Resolution**: Dropped the redundant `Customer` class and converted it into a static data file (`customers.json`) composed directly into the `Order` class (`this.customer`). The most effective way to untangle this confusion was stepping away from the IDE and mapping every requirement on paper — tracing how each piece of data mutates and which class owns it (time-consuming upfront, but saves massive refactoring later).


---
## 🚀 MVP Scope & Scoring Strategy
- **Core Loop First** 🎯: Focus on getting the end-to-end gameplay loop (`Order` -> `Craft` -> `Score` -> `Serve`) working cleanly before adding complex mini-game mechanics.
- **Simplified MVP Scoring** ⏱️:
  - **Waiting Score**: Calculated dynamically based on customer wait timestamps (`arriveTime`, `takeTime`, `serveTime`).
  - **Crafting Scores (`drink`, `topping`, `cake`)**: Binary check for the MVP — exact ingredient match gets a full `100` points; precision mechanics (pour level, drizzle alignment, etc.) were added after finishing the major loop.

---
## 🤖 AI Collaboration & Code Review Lessons
- **Be Aware of AI Blind Spots** ⚠️: During the developing process, for multiple times I found out that AI-generated snippets can introduce subtle bugs or poor readability if copied blindly:
  1. **Variable Shadowing & Scope Confusion**: Mixing up method parameters (e.g., `topping`), creating class attributes that are not exist (`this.topping`), and ignore nested score properties (`this.scores.topping`), or referencing raw constructor parameters (`customerId`) instead of already-assigned class fields (`this.customer`).
  2. **Vague Abbreviations**: Using lazy shorthand names like `idx` instead of clear, self-explanatory names like `index` (and pluralizing array parameters like `toppings` to distinguish them from single target strings). Used variable names like `orderTime` and `craftTime` instead of `takeTime` and `serveTime` which aligns better with `takeOrder()` and `serveOrder()`
  3. **Incomplete implementation**: AI only executes what is explicitly prompted — for example, forgetting to calculate and update `this.scores.wait` inside `serveOrder()` when not explicitly instructed.  
  4. **Inflexible with Edge Cases & Lack of Common Sense**: AI tends to think too linearly and ignore obvious domain facts. For example, given a strict 5-minute grace period, it blindly applied `Math.floor((wait - 300) / 10)`, which meant waiting 5 minutes and 5 seconds still resulted in 0 penalty—effectively extending the grace period by mistake instead of deducting a point the moment the 5-minute mark is crossed.<br></br>
- **Be your own boss** and never rely on AI to remember every piece of business logic. AI code also contains too many redundant, makes the code look heavy, low in efficiency.
