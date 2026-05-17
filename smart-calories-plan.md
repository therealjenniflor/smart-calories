# Smart Calories — Product Plan

---

## What This App Is

> A nutrition app that knows what's in your fridge, learns what you like to eat, and tells you exactly what to eat each day to hit your goals — adjusting in real time as your day unfolds. No math. No guessing. Just clear, actionable guidance built around your actual life.

---

## The Problem We're Solving

Most nutrition apps are calorie journals. You eat something, you log it, you find out you went over. That's it. They're reactive.

**Smart Calories** is **proactive**. It knows your goal, knows your fridge, knows your habits — and builds your day *before* you eat, then adapts *as* you eat. The difference is:

- **Other apps:** "You went 300 calories over."
- **Smart Calories:** "Here's how to adjust the rest of your day so you still hit your goal."

---

## Who This Is For

Someone who:
- Wants to lose fat, build muscle, or both
- Is tired of tracking food with no guidance attached
- Meal preps or shops regularly and wants the app to know what they have
- Gets frustrated when an app suggests food they don't have or can't make
- Wants to understand *why* they're eating what they're eating

---

## Platform Strategy

**Phase 1–6: Mobile app first (iPhone & Android)**
The core experience is designed for mobile. The camera (barcode scanning, food photos, grocery hauls), Apple Health, home screen widgets, and push notifications are all central to the daily experience — not add-ons.

**Phase 7+: Web app**
Once the mobile app is proven, a web version is built reusing all the same logic. The web version is the same experience adapted for a browser — minus camera-dependent features.

---

## What We're Building With

You don't need to know how to use these. Just what each one does.

| Tool | What It Does |
|---|---|
| **React Native + Expo** | Builds the iPhone & Android app from one codebase |
| **Next.js** | Builds the web version later, reusing most of the same logic |
| **Supabase** | Stores everything — meals, pantry, logs, your account. Also handles login. |
| **Open Food Facts + USDA** | Two large food databases we pull nutrition info from when you search |
| **Zustand + TanStack Query** | Keeps the screen instantly in sync with your data |
| **NativeWind / Tailwind** | The design system — controls spacing, color, typography, layout |
| **Claude Vision** | The AI that reads photos, food labels, and barcodes |
| **Turborepo** | Keeps mobile and web code organized in one place |

**The key concept for you as a designer:** The suggestion engine, macro math, and data structure are written once and shared between mobile and web. Only the UI layer changes between platforms.

---

## How the App is Organized (Project Folder)

```
The Project
  ├── Mobile App        ← iPhone & Android (built first)
  ├── Web App           ← Browser version (built later)
  └── Shared Logic
        ├── Database    ← all data connections
        ├── Core        ← suggestion engine, macro calculator
        └── UI Pieces   ← shared buttons, cards, components
```

---

## Build Roadmap

| Phase | Platform | What Ships |
|---|---|---|
| **1** | 📱 Mobile | Onboarding, goal wizard, profile setup |
| **2** | 📱 Mobile | Meal library, food search & camera scanning |
| **3** | 📱 Mobile | Pantry (fresh + freezer + grocery haul) |
| **4** | 📱 Mobile | Daily log + dynamic slot budgeting |
| **5** | 📱 Mobile | Suggestion engine + manipulation suggestions |
| **6** | 📱 Mobile | Progress & history, notifications, settings |
| **7** | 🌐 Web | Web version — same experience, browser adapted |
| **8** | 🌐 Web | Web-specific adjustments (upload vs camera) |
| **9** | 📱🌐 Both | AI photo recognition, smart insights, polish |

---

## Experience 1 — Onboarding & Goal Wizard

### What This Is

The first time a user opens the app. It collects enough information to calculate their daily calorie and macro targets — but it has to feel like a conversation, not a form.

### Design Principle

**Never use fitness jargon as the primary label.** People understand outcomes, not methods. Ask what they want to look and feel like — then map that to the right nutrition strategy behind the scenes.

---

### Screen Flow

```
Welcome → Goal → Body Stats → Activity → Pace → Results → Measurements
```

---

### Screen 1 — Goal Selection

Instead of "Cut / Bulk / Maintain / Recomp," users pick by outcome:

| What They See | What It Maps To |
|---|---|
| 🔥 I want to lose weight | Cut — calorie deficit |
| 💪 I want to look leaner and more muscular | Recomp — maintenance + high protein |
| 🏋️ I want to build muscle and size | Bulk — calorie surplus |
| ⚖️ I want to maintain where I am | Maintain — at TDEE |

---

### Screen 2 — Recomp Education (if selected)

Before moving on, recomp users see a dedicated explanation screen. Most people don't know this strategy exists by name.

> **Getting leaner and more muscular at the same time is called body recomposition.**
>
> Here's what makes it different:
> - The scale won't move much — and that's a *good* sign, not a bad one
> - Your body fat percentage will go down
> - Your muscle definition will increase
> - It takes longer than a pure cut or bulk, but you keep your muscle
>
> **The secret ingredient is progressive overload** — consistently lifting a little more than last time. Smart Calories handles your nutrition. Your job is to make sure the weights keep moving up.

**If they pick recomp but only do cardio**, they see a warning:

> Recomposition requires resistance training. Cardio alone burns calories but doesn't build the muscle needed to replace fat. Even 2 days of weight training per week makes a significant difference.

---

### Screen 3 — Body Stats

Inputs: age, biological sex, height, weight. User picks their preferred units (lbs/kg, ft-in/cm) at the top — persists throughout the app.

---

### Screen 4 — Activity Level

Three questions (not one vague slider):
1. How many days a week do you exercise?
2. What does your training look like? (Mostly lifting / Mostly cardio / Mix of both / Other)
3. How long are your typical sessions?

This gives a more accurate calorie calculation than a single "sedentary/active" dropdown.

---

### Screen 5 — Goal Pace

**For Cut and Bulk goals only.** Recomp gets its own screen (below).

Labels drive the choice. Numbers and calories are supporting detail — not the headline.

```
HOW FAST DO YOU WANT TO LOSE WEIGHT?

○ Slow
  You'll lose about 0.5 lbs per week
  Target: 2,050 kcal/day · Est. finish: Feb 2027

● Recommended  ★
  You'll lose about 1 lb per week
  Target: 1,800 kcal/day · Est. finish: Oct 2026

○ Fast  ⚠️
  You'll lose about 1.5 lbs per week
  Target: 1,550 kcal/day · Est. finish: Aug 2026

○ Very Fast  🚨
  You'll lose about 2 lbs per week
  Target: 1,300 kcal/day · Est. finish: Jun 2026
```

- Default is always pre-set to **Recommended**
- User changes it if they want to
- Each option shows: plain label → lbs/week → **target calories** → estimated goal date in real calendar format
- ⚠️ Fast shows a moderate warning about hunger and muscle preservation
- 🚨 Very Fast shows a strong warning strongly recommending they start at Recommended
- Above 2 lbs/week is a hard cap — blocked entirely

**Bulk pace works the same way** but in the other direction (gain, not lose). Warning at 1 lb/week about fat gain.

**Recomp pace screen** is replaced entirely with:

> There's no weekly weight target for recomposition — the goal is body composition change, not scale movement. Your calories will be set at maintenance with high protein to fuel muscle building. Expect visible results in 8–12 weeks of consistency.

---

### Screen 6 — Results

Shows what the app calculated. User can review before saving.

```
YOUR DAILY TARGETS

  Calories      1,800 kcal/day
  Protein         150g
  Carbs           180g
  Fat              50g

  Based on:
  Goal: Lose weight · Pace: Recommended
  TDEE: 2,300 kcal · Deficit: −500 kcal

  Est. goal date: October 14, 2026

  [Looks good]   [Adjust manually]
```

---

### Screen 7 — Starting Measurements

The final onboarding step. Logged once to establish a baseline — weekly after that.

> "Before you start, let's log your starting measurements. You only need to do this once a week after today."

Measurement inputs with a **tappable body diagram** — every measurement point on the diagram expands to show exactly where to measure, how to do it, and the most common mistake. Specifically calls out **waist vs stomach** as these are commonly confused:

- **Waist** = narrowest point of your torso, 1–2 inches *above* your belly button
- **Stomach** = *at* your belly button — typically 2–4 inches larger than your waist

Body diagram has three silhouette options: male / female / neutral.

---

### How Macros Are Set

Macros are calculated from the calorie target based on goal:

| Goal | Protein | Carbs | Fat |
|---|---|---|---|
| Cut | 40% | 35% | 25% |
| Recomp | 1g per lb of bodyweight (anchored first, rest split between carbs & fat) | Moderate | Moderate |
| Bulk | 30% | 45% | 25% |
| Maintain | 30% | 40% | 30% |

Formula used: **Mifflin-St Jeor** — the most accurate widely-used BMR formula. Result × activity multiplier = daily calorie burn (TDEE). Apply deficit or surplus to get the daily target.

---

## Experience 2 — Body Measurements & Check-ins

### What This Is

Weekly tracking of weight and body measurements. The data behind the progress charts — and the thing that tells recomp users they're actually making progress even when the scale doesn't move.

### Why Weekly (Not Daily)

Daily weight fluctuates too much — water, food, hormones. A 2 lb swing overnight is normal and meaningless. Weekly averages reveal the actual trend. Daily weigh-ins cause anxiety and mislead users.

---

### What's Tracked

| Measurement | Why It Matters |
|---|---|
| Weight | Baseline for all goals |
| Waist | Best single indicator of fat loss |
| Stomach (navel) | Widest part of abdomen |
| Chest | Upper body muscle gain indicator |
| Hips | Body shape change |
| Arms (bicep) | Muscle gain marker |
| Thighs | Lower body composition |
| Shoulders | Shows recomp progress early |
| Body Fat % | Optional — user enters if they have a scale or calipers |

---

### Goal-Specific Display

What gets shown prominently depends on the goal:

| Goal | Hero Metric | Supporting |
|---|---|---|
| Cut | Weight ↓ | Waist, body fat % |
| Recomp | Waist ↓ + Arms/Chest ↑ | Weight shown small with "that's normal ✓" |
| Bulk | Weight ↑ + Arms/Chest ↑ | All measurements |
| Maintain | Weight flat | Optional measurements |

Recomp users should **never** see weight as the headline metric. The scale is not the point for them.

---

### Weekly Check-In Flow

One screen, once a week (prompted every Monday):

1. Log weight (required)
2. Log measurements (encouraged, not required)
3. Progressive overload check-in:
   - Are your lifts going up? → Yes / About the same / No, struggling
4. Optional reflection note

**If "About the same" or "struggling" two weeks in a row:**
> "Your nutrition is on point. Recomp progress also depends on progressive overload — try adding 2.5–5 lbs to your main lifts, or one extra rep per set."

---

### Smart Callouts

After enough data, the app surfaces pattern-based messages:
- *"Arms up + waist down = textbook recomp. Keep going."*
- *"Your weight has dropped faster than expected — you may be losing muscle. Consider adding 100 kcal to your daily target."*

---

## Experience 3 — Calorie Rollover

### What This Is

A setting that determines what happens when you eat more or less than your daily target. Gives users flexibility without losing sight of their weekly goal.

### The Three Modes

**Daily Reset**
Each day starts fresh. Yesterday has no impact on today. Simple, strict.

**Rollover** *(recommended default)*
Eat less today → extra calories carry to tomorrow.
Eat more today → deficit comes off tomorrow.
The week stays balanced automatically.

**Weekly Budget**
Think in weekly totals instead of daily. Move calories freely across the week. Most flexible — best for people with unpredictable schedules.

---

### Guardrails

Rollover has limits so it doesn't become a binge/restrict cycle:

| Rule | Limit |
|---|---|
| Max you can bank | +300 kcal |
| Max that comes off tomorrow | −300 kcal |
| If debt is bigger than 300 kcal | Split across 2 days |
| Minimum daily floor (safety) | 1,200 kcal (women) / 1,500 kcal (men) |

---

### The "Log Anyway" Moment

When a user logs something that puts them over their budget, they get three options:

1. **Log it & reset tomorrow** — tomorrow starts fresh at base target
2. **Log it & roll the difference** — tomorrow's target adjusts down (within the cap)
3. **Go back & adjust the meal** — modify before logging

The suggestion engine automatically rebuilds tomorrow's meal plan against the adjusted target.

---

## Experience 4 — Meal Library

### What This Is

The user's personal collection of meals. Every suggestion the app makes comes from here. The more meals in the library, the smarter and more varied the suggestions.

### Two Types of Meals

**Simple:** One food, one portion. A banana. A protein shake. Greek yogurt.

**Composite:** Multiple ingredients combined. Chicken rice bowl. Overnight oats. Stir fry.

Both look the same in the library — the difference is just how many ingredients are inside.

---

### Meal Variations

Instead of saving "Chicken Bowl - light" and "Chicken Bowl - standard" as two separate meals, variations live under one parent:

```
Chicken Rice Bowl
  ├── Standard       622 kcal  ← base version
  ├── Lighter        362 kcal  ← less rice, more veg
  └── High Carb      780 kcal  ← extra rice for training days
```

This keeps the library clean and powers the swap suggestions — the app already knows a lighter version exists.

---

### Building a Meal — The Flow

1. Name the meal + pick which slots it fits (Breakfast / Lunch / Dinner / Snack — can be multiple)
2. Search or scan ingredients, set grams for each
3. App auto-calculates calories and macros
4. Shows pantry match before saving ("✅ You can make this now" / "❌ Missing: salmon")

---

### Pantry Match

Every meal in the library shows real-time availability:
- 🟢 **Can make now** — all ingredients in pantry
- 🟡 **Missing 1–2 ingredients** — mostly there
- 🔴 **Missing key ingredients** — can't make right now

---

### Meal Prep

Meals can be tagged as meal prepped with a serving count:

> "How many servings did you make? [4]"

The app then knows you have 4 servings available across the next 4 days. No re-logging each day — it tracks the remaining count automatically.

---

### Library View

Filterable by slot. Sortable by recently used. Meal detail shows usage history — how many times confirmed vs swapped. The suggestion engine uses this to learn preferences over time.

---

## Experience 5 — Pantry Management

### What This Is

The user's live fridge, shelf, and freezer. Everything the suggestion engine uses to know what meals are actually makeable. The more accurate the pantry, the smarter the suggestions.

### Three Tiers

**🏠 Always Have**
Staples that are always in the house. These never expire in the app. Examples: eggs, oats, olive oil, protein powder, rice.

**🛒 Have Right Now**
This week's groceries. Time-limited — the app tracks when these are likely to expire and prioritizes them in suggestions before they go bad.

**🧊 Freezer**
Available but needs thaw time. The app plans ahead and sends thaw reminders the evening before you'll need something.

---

### Default Expiry by Food Type

| Food | Default Expiry |
|---|---|
| Fresh fish | 2–3 days |
| Fresh meat | 3–4 days |
| Fresh veg | 5–7 days |
| Dairy | 5–7 days |
| Leftovers | 3 days |

User can edit any default.

---

### Freezer & Thaw Planning

The app works backwards from your meal plan:

- Frozen chicken is planned for Wednesday dinner
- App calculates: needs to start thawing Tuesday evening
- Thaw reminder fires Tuesday at 7pm: *"Move your chicken to the fridge tonight — it'll be ready for Wednesday's dinner."*
- Frozen veg and fruit are cook-from-frozen — no thaw needed, always available

Thaw states: **Frozen → Thawing → Ready**

---

### Expiry Alerts

When something is about to expire, it gets prioritized in suggestions:

> *"Your salmon expires tomorrow. Here are 2 meals you can make tonight:"*
> - Salmon Stir Fry — 490 kcal
> - Salmon & Sweet Potato — 580 kcal

---

### What Can I Make Right Now?

A dedicated view that cross-references pantry against meal library:
- ✅ Full match — make it tonight
- 🟡 Missing 1 ingredient — tappable, adds to shopping list
- 🔴 Missing 2+ — not happening this week

---

### Shopping List

Auto-generated from missing ingredients. Never something users maintain manually. Shareable and copyable.

---

### How to Update the Pantry

#### Grocery Haul Photo (The Fast Way)

After a grocery run, user lays everything on the table and takes one photo:

1. **Snap or upload** — one photo of all items spread out on a flat surface
2. **AI reads the photo** — identifies every visible item. Prioritizes barcodes (exact) → labels (high confidence) → food appearance (lower confidence)
3. **Review screen** — items grouped by how confident the AI is:
   - ✅ High confidence (barcode/label) — pre-checked, minimal review
   - 🟡 Lower confidence — shows the guess with "Is this right? Yes / No, it's ___"
   - ❓ Couldn't identify — flagged for manual addition
4. **Set tier & expiry** — choose Always Have / Have Right Now / Freezer. Expiry auto-set by food type, always editable.
5. **Confirmation screen** — shows what was added + which new meals are now unlocked in the library

The meal unlock moment is motivating — restocking immediately shows value.

#### Add Individual Items (The Precise Way)

From inside the pantry section. Search by name or use the camera:

**The accuracy hierarchy — shown explicitly to guide users:**

| Method | Accuracy | Best For |
|---|---|---|
| ★ Barcode | Exact match | Any packaged food |
| ★★ Food Label (OCR) | Very accurate | Packaged food, barcode missing |
| ★★★ Scan Food (AI) | Good | Fresh produce, unpackaged items |
| Search by name | High | Bulk items, generic ingredients |

After identifying — confirm values, set portion/quantity, choose tier, set expiry.

---

## Experience 6 — Daily Log & Dynamic Slot Budgeting

### What This Is

The screen users open every day. It answers three questions at a glance:
1. Where am I today?
2. What should I eat next?
3. How much do I have left?

### The Key Differentiator

Other apps (Lifesum, MyFitnessPal) show you a calorie budget and let you log against it. When you go over on lunch, dinner still shows the original budget — you have to do the math yourself.

**Smart Calories recalculates every remaining slot in real time.** Go 160 kcal over on breakfast and every remaining slot adjusts automatically so the day still adds up.

---

### Pre-Calculated Slot Budgets

Every morning, the daily calorie target is distributed across 4 fixed slots:

```
Tuesday · 1,800 kcal target

  🌅 Breakfast     400 kcal  (22%)
  ☀️  Lunch          540 kcal  (30%)
  🌆 Dinner         630 kcal  (35%)
  🍎 Snack          230 kcal  (13%)
```

Default split based on typical eating patterns. User can customize their own split in settings.

---

### Dynamic Readjustment — How It Works

Log breakfast at 560 kcal (160 over the 400 budget). The app immediately recalculates:

```
  🌅 Breakfast     ✅ 560 kcal logged  (+160 over)
  ☀️  Lunch          487 kcal  ↓ was 540
  🌆 Dinner         570 kcal  ↓ was 630
  🍎 Snack          183 kcal  ↓ was 230
  ─────────────────────────────────────
  Total still:    1,800 kcal  ✅
```

**Macros adjust per slot too** — not just calories.

Works both directions. Eat less than planned → surplus rolls forward and remaining slots get a little more.

**Redistribution options (user preference):**
- Proportional across remaining slots (default)
- All to the next slot
- Cut snack first, protect main meals
- Protect dinner, adjust lunch & snack only

**The suggestion engine reacts too** — it re-picks meals that fit the new adjusted slot budget. If breakfast goes over and dinner's budget drops to 570, the engine finds a dinner that fits 570, not the original 630.

---

### Slot States

| State | What It Means | User Action |
|---|---|---|
| ✅ Logged | Meal eaten and recorded | Edit / View detail |
| 💡 Suggested | App picked this, awaiting confirmation | Confirm / Swap / Log different |
| ➕ Not planned | Empty slot | Add meal |
| ⏭️ Skipped | User skipped this meal | Undo |

---

### Logging a Meal — Three Paths

**1. Confirm suggestion** — one tap. Fastest path. Meal logs instantly.

**2. Swap suggestion** — opens ranked alternatives that fit the adjusted slot budget, sorted by best macro fit.

**3. Log something different** — search or scan. Shows calorie fit against remaining budget as you browse.

---

### Real-Time Flag

The moment a meal is selected that puts the user over their slot or daily budget:

```
⚠️ This puts you 280 kcal over today

🔄 SWAP OPTIONS
   Lighter Chicken Bowl   → saves 260 kcal
   Half portion           → saves 240 kcal

✂️ CUT BACK ELSEWHERE
   Skip snack             → saves 230 kcal
   Reduce dinner by 25%   → saves 190 kcal

📅 ROLLOVER OPTIONS
   Log it & roll −280 to tomorrow
   Log it & reset (fresh start tomorrow)

[Go back]
```

---

### Portion Adjustment

Available any time a meal is logged. Slider and exact number input always together — they stay in sync:

- Move the slider → number updates live
- Type a number → slider jumps to that position
- Common portion shortcuts below for speed
- Field accepts any value (the slider has a visual range but the field doesn't limit you)

---

### Quick Log

Long-press any slot → bottom sheet appears with top meals, one-tap logging. No confirmation screen unless an overage flag is triggered.

---

### End of Day Summary

When all slots are filled:
- Total kcal vs target
- Macro breakdown vs targets
- Rollover balance (what carries to tomorrow)
- Positive reinforcement message — not a report card
- Preview of tomorrow's adjusted target

---

## Experience 7 — Food Search & Scanning

### What This Is

How users find and add food to their meals, pantry, or daily log. Available in four places throughout the app: meal builder, pantry, daily log, quick add. Same behavior everywhere.

### Two Sources

**USDA Database** — highly accurate for whole foods and ingredients. Labeled ★ Verified.

**Open Food Facts** — covers branded and packaged products globally. Supports barcode lookup. User-submitted entries flagged with ⚠️ Unverified when accuracy isn't guaranteed.

The app checks the user's personal search history first (instant) before hitting either database.

---

### One Scan Button — Three Camera Modes

```
[📷 Scan] → camera opens

  [Scan Food]  [Barcode]  [Food Label]

  📷 photo upload from library (bottom right)
```

Modes switch without closing the camera. The targeting frame changes shape to guide the user.

**Scan Food (AI):** Point at a meal or food. Claude Vision identifies what's there. Always shows confidence per item. Estimates are always labeled as estimates. User adjusts portions before logging. Low-confidence items flagged individually. Restaurant meals show a ±150 kcal honesty warning.

**Barcode:** Point at a barcode. Instant lookup. If the product isn't in the database → immediately offers label scan. No dead ends.

**Food Label (OCR):** Point at the nutrition facts panel. Reads the printed values. Always shows what it extracted for the user to confirm before saving. Can be saved as a custom food for future use.

**Photo upload:** Works on both mobile and web. Same AI logic — just via file picker instead of camera. The web fallback for all camera modes.

---

### Accuracy Hierarchy (Shown to Users)

| Method | Accuracy | Best For |
|---|---|---|
| USDA Search | ⭐⭐⭐⭐⭐ | Whole foods, ingredients |
| Barcode + verified | ⭐⭐⭐⭐⭐ | Packaged foods |
| Label scanner | ⭐⭐⭐⭐⭐ | Any packaged food |
| Photo recognition | ⭐⭐⭐ | Home meals, restaurants |
| User entered | ⭐⭐⭐⭐ | Custom recipes |

---

### Incomplete Data Handling

Never silently fill missing values with zero — that corrupts macro tracking. If a food is missing a macro:
- Flag clearly which value is missing
- Give three options: use anyway / find a verified alternative / enter manually

---

### Portion Input

Slider + exact number input, always together, always in sync.

---

### How It Learns

- Recent foods surface before database results
- After a few uses, the typical portion pre-fills automatically
- Most-used foods are pinned to the top of search results

---

### Mobile vs Web

| Method | Mobile | Web |
|---|---|---|
| Search by name | ✅ | ✅ |
| Barcode scan | ✅ | ❌ |
| Label scan | ✅ | ❌ |
| Take a photo | ✅ | ❌ |
| Upload a photo | ✅ | ✅ |

---

## Experience 8 — Manipulation Suggestions

### What This Is

The real-time guidance engine. When something doesn't fit — a meal puts you over, a macro is off, an ingredient is about to expire — the app tells you exactly what to do about it, with actionable options pulled from your actual pantry and meal library.

### When It Fires

| Situation | Trigger |
|---|---|
| Meal puts you over budget | Calorie or macro overage |
| Protein is short at end of day | Macro gap |
| Something is about to expire | Expiry pressure |
| Significant calories still remaining | Under budget |

---

### How Suggestions Are Generated (Three Layers)

**Layer 1 — Check for a variation**
Does this meal already have a lighter or heavier variation saved? If yes, surface it first. It's the most familiar option and lowest friction.

**Layer 2 — Swap an ingredient**
Look at each ingredient in the meal. Find alternatives in the pantry from the same food category. Calculate the calorie and macro difference. Rank by how much the problem gets solved vs how much the meal changes.

**Layer 3 — Adjust other slots**
Look at remaining unlogged meals in the day. Calculate what reducing or skipping each one saves. Rank by least disruptive (cut snack before cutting dinner).

---

### Suggestion Card Format

Every suggestion looks the same:

```
🔄 Swap white rice → cauliflower rice

   Saves:   180 kcal   −38g carbs
   Keeps:   Protein unchanged ✅
   Pantry:  ✅ You have it

   [Apply]   [See details]
```

One tap applies it. No extra confirmation screens for simple swaps.

---

### Quality Rules

- Never suggest a swap that drops protein below goal
- Flag it when a swap changes the flavor significantly
- Never suggest an ingredient the user doesn't have in their pantry
- Never suggest reducing a meal by more than 50%
- Don't suggest skipping meals repeatedly

---

### "I Don't Have That" Flow

When a suggested swap ingredient isn't in the pantry:

```
❌ You don't have fat-free Greek yogurt

What do you have instead?
🔍 Search...    [📷 Scan]

YOUR PANTRY — possible matches
  Avo Mayo       ← app finds similar items from pantry
  Lite Mayo
```

The app looks for items in the same food category from the pantry before giving up.

Once the user selects their actual ingredient:

```
You have: Lite Mayo

Use 20g of Lite Mayo instead of 30g of regular mayo

  Regular mayo  30g  →  90 kcal
  Lite mayo     20g  →  30 kcal
  Saves:              →  60 kcal ✅
  (vs 72 kcal with yogurt — close!)

  Fat:  10g → 3.5g   ✅
  Taste change: minimal

  [Apply]   [Try something else]
```

The app always communicates:
- Exactly how much of their ingredient to use
- What it saves vs the original (not vs the ideal swap)
- An honest note if the substitute doesn't fully solve the problem
- An alternative path if the substitute is worse than expected

Every "I have something else" moment prompts the user to add that item to their pantry — so it gets found automatically next time.

---

### Learns Over Time

Applied suggestions rank higher. Dismissed suggestions rank lower. After enough use, the engine stops offering suggestions the user never takes.

---

## Experience 9 — Progress & History

### What This Is

Where users see their progress over time. Not a data dump — a curated view of what's actually meaningful for their goal.

### Four Tabs

**Overview** — a snapshot of everything at once. Goal progress, weekly calendar dots, avg calories, protein consistency.

**Nutrition** — calorie trend chart (actual vs target), macro bars, best and worst days called out, pattern insights.

**Body** — weight trend chart, measurement table (start → now → delta), body fat % if tracked, smart callouts.

**History** — full daily log browseable by month. Tap any day to see the full meal breakdown — what was suggested, what was confirmed, what was swapped.

---

### Goal-Specific Views

| Goal | What's Prominent | What's De-emphasized |
|---|---|---|
| Cut | lbs lost, deficit adherence % | — |
| Recomp | Waist ↓, Arms/Chest ↑ | Weight (shown small with "that's normal ✓") |
| Bulk | lbs gained, surplus adherence % | — |
| Maintain | weight variance, target adherence % | — |

Recomp users should never see weight as the headline. The scale is not the point.

---

### Streaks

Streaks track **logging** — not perfection. A logged day counts even if you went over. Penalizing users for an imperfect day causes app abandonment.

---

### Smart Insights

After enough data, the app automatically surfaces patterns:

> *"Your protein dips every Saturday — avg 109g vs 148g on weekdays. Try adding a protein shake Saturday morning."*

> *"Your weight loss is faster than your goal pace. Consider adding 100 kcal to preserve more muscle."*

---

### Weekly Check-In Summary

Generated every Monday:
- Days logged, avg calories, protein goal hit rate
- Weight and measurement delta from last week
- Progressive overload check result
- Best meal of the week
- Hardest day + a specific tip for the coming week

---

### Export Options

- CSV (full data download)
- Shareable progress image (clean visual card — something people actually want to post)
- PDF weekly/monthly report

---

### Shareable Progress Card

```
  ┌─────────────────────────┐
  │  6 Week Progress        │
  │                         │
  │  ↓ 4.2 lbs             │
  │  ↓ 2.1 in waist        │
  │  ↑ 0.8 in arms         │
  │                         │
  │  🔥 12 day streak       │
  │  90% consistency        │
  │                         │
  │  Smart Calories      │
  └─────────────────────────┘
```

---

## Experience 10 — Notifications & Reminders

### Philosophy

Quality over quantity. A daily cap of **4 notifications maximum.** Every notification must be:
- Timely (right moment, not just scheduled)
- Actionable (something the user can do in one tap)
- Skippable (never block or guilt-trip)

Users who get too many notifications turn them all off. That's worse than no notifications.

---

### Notification Types

**Meal Reminders** — reminds you to log. Smart: never fires if the meal is already logged.

**Daily Plan** — morning summary with the day's suggested meals. Includes one-tap confirm from the lock screen so users don't even have to open the app.

**Pantry & Freezer** — expiry alerts and thaw reminders. Time-sensitive so they fire the evening before, not the morning of.

**Water** — +1 glass button directly on the notification. Logs without opening the app.

**Weekly Check-in** — Monday morning. Snooze 2 hours (not tomorrow — the check-in matters).

**Streaks** — fires at 8pm if nothing has been logged and the user has an active streak. Only fires once.

**Insights** — weekly digest only. One insight per week. Never a daily tip (those get ignored within days).

---

### Priority Order (When the Daily Cap is Hit)

1. Streak at risk (highest retention impact)
2. Thaw reminder (time-sensitive)
3. Expiry alert (food waste)
4. Daily plan
5. Meal reminder
6. Weekly check-in
7. Water
8. Insights

---

### Smart Rules

- Never fire if the user already took the action
- Respect quiet hours: 10pm–7am
- Bundle pantry alerts — one notification for multiple expiring items, not three separate ones
- Never repeat the same insight within 60 days

---

### Vacation Mode

One toggle. Pause everything for 1 week / 2 weeks / custom duration.
**Streaks are protected during a pause.** Users shouldn't feel punished for going on vacation.

---

## Experience 11 — Settings, Profile & Preferences

### Profile Screen

Top of the screen shows the user's photo, name, age, current weight, goal, pace, and active diet at a glance — no digging required.

Below that, two sections: **Customization** and **Goals**.

---

### Adjust Macronutrients

A circular ring showing the three macros adding up to 100% (inspired by Lifesum — it's the best visual for this). Slider + number input for each macro. Shows grams, percentage, and calories for each simultaneously.

**Auto-Adjust Macros toggle:** Change one macro and the others proportionally adjust to keep the total at 100%. Prevents the frustrating "101%" problem.

**Set to Original** resets to the app-calculated values.

---

### Adjust Calories

Simple modal. Shows TDEE, current deficit, and current pace for context — so users understand what changing this number actually means. Reset to Default available.

---

### Food Preferences

**Dietary style — pick one (radio buttons):**
No restrictions / Vegetarian / Vegan / Pescatarian / Keto / Mediterranean / High Protein

**Allergies — pick any (toggles):**
Gluten / Wheat / Lactose / Milk / Nuts / Shellfish / Eggs / Soy

"No allergies" turns off all others when toggled on.

**Disliked foods:** Free-add list. Soft filter — the suggestion engine deprioritizes these but doesn't block them.

These settings have real consequences: allergens are never surfaced in suggestions or food search results. Dietary style filters the meal library.

---

### Water Settings

- Water Tracker, Show Water Tips, Export to Health toggles
- Siri shortcut: *"Hey Siri, track water"*
- Daily goal slider — shows fl.oz and glasses simultaneously
- Custom drink size: Default 8oz / Small 6oz / Large 12oz / Custom (not everyone's "glass" is the same)
- Units: fl.oz / ml / glasses only

---

### Key Preference Toggles

| Toggle | Default | What It Does |
|---|---|---|
| Appearance | System | Light / Dark / System |
| Live Activity / Dynamic Island | ON | Macros visible on lock screen while using other apps |
| Add Burned Calories | OFF | Reads exercise calories from Apple Health and adds back to daily goal |
| Rollover Calories | ON | Max 300 kcal carry between days |
| Auto-Adjust Macros | ON | Change one macro → others adjust to stay at 100% |
| Training Day Macros | ON | Carbs slightly higher on lifting days, lower on rest days |
| Flag Overages Automatically | ON | Alert before logging a meal that exceeds the slot budget |
| Quick Log | ON | Long-press a slot for fast one-tap meal logging |
| Badge Celebrations | ON | Full-screen animation when hitting a milestone |

---

### Apple Health (Mobile Only)

**Sends to Health:** Calories eaten, protein/carbs/fat, water intake, body weight, measurements

**Reads from Health:** Exercise calories burned, workouts logged, smart scale weight (auto-fills weekly check-in — removes the biggest friction point in check-ins)

---

### Home Screen Widgets (Mobile Only)

Three sizes for the iPhone home screen:

**Small (2×2):** Calories eaten + remaining

**Medium (4×2):** Calories progress bar + macro totals

**Large (4×4):** All four meal slots with status, calories eaten, macros — the full day at a glance without opening the app

---

### Settings Navigation

```
ACCOUNT
  Personal Details
  Preferences
  Language
  Upgrade to Family Plan

GOALS & TRACKING
  Apple Health        ✓ Connected
  Edit Nutrition Goals
  Goals & Current Weight
  Tracking Reminders
  Weight History
  Measurement History

PANTRY & MEALS
  Manage Pantry
  Freezer Items
  Meal Library
  Shopping List

APP
  Widgets             How to add?
  Privacy & Data
  Send Feedback
  Rate the App
  About
```

---

## Core Design Principles

1. **Smart Calories owns your nutrition. You own your training.** We educate on progressive overload but Smart Calories is not a workout tracker.

2. **Suggestions should feel like a knowledgeable friend** who knows your fridge, knows your goals, and gives you real actionable options — not generic diet advice.

3. **Every logged meal makes the rest of the day smarter.** Dynamic slot budgeting means Smart Calories always reflects your current reality.

4. **Never a dead end.** Barcode fails → offer label scan. Swap ingredient missing → find what user has. Over budget → multiple resolution paths.

5. **Pantry gates everything.** No point suggesting a meal you can't make.

6. **Streaks reward logging, not perfection.** Consistency over obsession.

7. **Labels before numbers.** Slow / Recommended / Fast before 0.5 / 1.0 / 1.5 lbs/week.

8. **Goal-appropriate metrics.** Recomp users never see weight as the headline.

9. **Accuracy is always communicated.** AI estimates are never presented as facts.

10. **Setup should be fast.** Quick-pick grids, smart defaults, reasonable auto-fills everywhere.

---

## Database Schema (For Reference)

This section is for the developer. You don't need to understand the details — it documents every piece of data the app stores.

```
-- Account
users
user_profiles           ← goals, targets, preferences, pace
notification_settings

-- Body Tracking
body_measurements       ← weekly weight + measurements
weekly_checkins         ← check-in log + overload status

-- Foods
foods                   ← cached API results
user_custom_foods       ← manually entered foods
user_food_history       ← what you've searched + typical portions

-- Meal Library
meals
meal_variations
meal_ingredients
meal_prep_log           ← serving counts for batch-cooked meals

-- Pantry
pantry_items            ← all three tiers + thaw state
thaw_reminders
pantry_bulk_imports     ← grocery haul photo sessions
shopping_list_items
pantry_history

-- Daily Planning
day_plans
day_plan_meals
meal_slot_budgets       ← original vs adjusted budgets per slot

-- Daily Logging
daily_logs              ← base target, effective target, rollover balance
meal_log_entries        ← every logged meal with portion + input method

-- Suggestion Engine
meal_feedback           ← confirmed / swapped / skipped
suggestion_weights      ← learned preferences per meal
swap_attempts           ← what swaps were offered + what user actually used

-- Progress
weekly_summaries
insights                ← auto-surfaced pattern observations

-- Notifications
notification_log
```

---

---

# Phase Handoff Contracts

This section is the build contract between every phase. It tells each agent exactly what to build, what already exists, what decisions are locked, and what to hand off when done.

**How it works:**
- Before starting a phase → read every Completion Report above yours
- Before stopping a phase → fill in your Completion Report
- No agent starts without reading this. No agent stops without filling it in.

---

## Established Conventions

These apply to every phase. Never deviate without documenting why.

### Tech Stack
- **Mobile:** React Native + Expo
- **Web (Phase 7+):** Next.js
- **Database & Auth:** Supabase
- **Styling:** NativeWind
- **State:** Zustand (local UI state) + TanStack Query (server data)
- **Food APIs:** Open Food Facts (primary) + USDA FoodData Central (fallback)
- **AI:** Claude Vision (photo recognition, OCR)

### Project Structure
```
/apps/mobile        ← React Native app
/apps/web           ← Next.js (Phase 7+)
/packages/db        ← Supabase client, types, all queries
/packages/core      ← suggestion engine, macro calculator, shared logic
/packages/ui        ← shared UI components
```

All business logic lives in `/packages/core` or `/packages/db`. Never put logic directly in the app layer — it needs to be reusable for the web version later.

### Design Patterns (Carry Forward Every Phase)
- Slider + exact number input always together, always in sync
- Labels before numbers (Slow / Recommended / Fast, not 0.5 / 1.0 / 1.5)
- Pantry match shown on every meal card
- Accuracy/confidence always communicated to user — never hide AI uncertainty
- Never a dead end — every failure state has an alternative path
- Positive reinforcement in progress and completion states — not report cards

### Tone
- Plain language throughout. No fitness jargon as primary labels.
- Proactive, not reactive. Smart Calories tells users what to do, not just what happened.
- Honest about estimates. AI guesses are always labeled as estimates.

---

## Phase Status Tracker

| Phase | Status | Agent Notes |
|---|---|---|
| Phase 1 — Onboarding & Goal Wizard | ✅ Complete | Branch: worktree-phase-1-onboarding |
| Phase 2 — Meal Library & Food Search | ⬜ Not started | |
| Phase 3 — Pantry Management | ⬜ Not started | |
| Phase 4 — Daily Log & Slot Budgeting | ⬜ Not started | |
| Phase 5 — Suggestion Engine | ⬜ Not started | |
| Phase 6 — Progress, Notifications & Settings | ⬜ Not started | |
| Phase 7 — Web Version | ⬜ Not started | |

Status options: ⬜ Not started · 🔄 In progress · ✅ Complete · 🚧 Blocked

---

## Phase 1 Handoff — Onboarding & Goal Wizard

### Scope
Everything a new user experiences before they reach the home screen. After this phase, a user can sign up, set their goal, calculate their daily targets, and log their starting measurements. Nothing else works yet — this is the foundation everything else builds on.

### Screens to Build
1. **Welcome / Sign Up / Log In** — email + Google auth via Supabase
2. **Goal Selection** — four outcome-based options (not fitness jargon)
3. **Recomp Education Card** — shown only if user picks "Get leaner & more muscular"
4. **Cardio-Only Warning** — shown if user picks Recomp but only does cardio
5. **Body Stats** — age, biological sex, height, weight. Unit picker (lbs/kg, ft-in/cm) at top — persists throughout app
6. **Activity Level** — 3 questions: days/week, exercise type, session length
7. **Goal Pace** — Slow / Recommended ★ / Fast ⚠️ / Very Fast 🚨. Recomp skips this.
8. **Results** — shows calculated targets. User can review or adjust manually before saving
9. **Starting Measurements** — weight + body measurements with tappable body diagram

### Key Rules
- Default pace is always pre-set to Recommended
- Each pace option shows: label → lbs/week → target calories → real calendar date (not "X weeks")
- Fast shows ⚠️ warning. Very Fast shows 🚨 strong warning. Above 2 lbs/week is hard-blocked.
- Recomp shows a different screen instead of the pace slider
- Body diagram has three silhouette variants: male / female / neutral

### Database Tables to Create
```
users           ← created by Supabase Auth automatically
user_profiles   (user_id, tdee, deficit_kcal, protein_g, carbs_g, fat_g,
                 weight_kg, goal, goal_pace_lbs_per_week, goal_weight_lbs,
                 estimated_goal_date, calorie_mode, rollover_cap, debt_cap,
                 slot_distribution, exercise_days, exercise_type, session_length,
                 body_diagram_type, pace_warning_acknowledged)
body_measurements (id, user_id, logged_at, weight, waist, stomach, chest,
                   hips, arms, thighs, shoulders, body_fat_pct)
```

### Definition of Done
- [ ] User can sign up with email and with Google
- [ ] Returning users skip onboarding and go to home screen
- [ ] All 9 screens exist and flow correctly
- [ ] Goal selection uses plain language (not Cut/Bulk/Recomp/Maintain as labels)
- [ ] Recomp education card appears only for the correct goal
- [ ] Cardio-only warning fires only for Recomp + cardio-only
- [ ] Pace defaults to Recommended. Above 2 lbs/week is blocked.
- [ ] Results screen shows: target calories, macros, TDEE, deficit, calendar goal date
- [ ] Starting measurements screen has tappable body diagram
- [ ] All data saves correctly to Supabase
- [ ] Units persist once selected

### Decisions Locked — Do Not Revisit
- Outcome-based goal labels — core product principle
- Mifflin-St Jeor BMR formula — do not swap
- 2 lbs/week hard cap — do not raise
- Recomp has no pace slider — different flow entirely
- Three body diagram silhouettes — male, female, neutral

### Open Questions
- What does the home screen placeholder look like while other phases are building? → Resolved: simple placeholder with Sign Out button
- Ship with email-only auth first, or require Google from day one? → Resolved: email + Google OAuth + Apple ID from day one

### Completion Report
```
Date completed: 2026-05-17
Agent notes: Built by subagent-driven-development with spec + quality review gates on every task.

What was actually built vs scope:
  ✅ All 9 onboarding screens built and reviewed
  ✅ Turborepo monorepo: /apps/mobile, /packages/db, /packages/core, /packages/ui
  ✅ Expo managed workflow (SDK 54), NativeWind v4
  ✅ Supabase schema migration (001_initial_schema.sql) with RLS, indexes, triggers
  ✅ Typed DB layer (@smart-calories/db) with upsertUserProfile, insertBodyMeasurement, getUserProfile
  ✅ Auth: email + Google OAuth + Apple ID (expo-apple-authentication)
  ✅ Email sign-up confirmation feedback (check your email message)
  ✅ Macro calculator: Mifflin-St Jeor + activity multiplier in @smart-calories/core
  ✅ Goal Pace: 4 options (0.5–2.0 lbs/wk), two-tap confirmation for Very Fast
  ✅ Results screen with manual adjust modal (calorie + macro % sliders)
  ✅ Measurements: 8 fields, 3 body diagram silhouettes, per-field instruction modals
  ✅ Waist vs Stomach callout explicitly shown
  ✅ Onboarding gate: returning users (onboarding_complete=true) skip onboarding
  ✅ All data saved to Supabase on complete screen with loading/error states
  ✅ Unit persistence: imperial/metric stored in user_profiles

What was deferred and why:
  - Home screen (Phase 2+ scope) — placeholder only
  - Google OAuth requires Supabase project configuration (redirect URI) — wired but needs project setup
  - Apple ID requires app.json plugin config and paid Apple Developer account — plugin added, certs not included

Decisions made outside original scope:
  - Added Apple ID auth (user requested at session start)
  - Added email verification confirmation message (quality improvement)
  - Added delete RLS policies and DB indexes (quality improvement)
  - ExerciseType imported from @smart-calories/db in packages/core (type safety fix)
  - Maintain goal routes directly to results (same as recomp — no pace screen)

Bugs or known issues:
  - Google OAuth and Apple ID require Supabase project configuration before they work
  - Body diagram is text/View-based (not an SVG illustration) — functional but not a drawn silhouette
  - env vars must be set in .env for the app to boot (throws on missing vars — by design)

Supabase project URL: Not yet created — user must create and configure
Environment variables needed:
  EXPO_PUBLIC_SUPABASE_URL=<your-project-url>
  EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>

How to run locally:
  1. Create a Supabase project at supabase.com
  2. Run /supabase/migrations/001_initial_schema.sql in the SQL editor
  3. Enable Google and Apple providers in Supabase Auth settings
  4. cp .env.example .env && fill in your URL and anon key
  5. cd apps/mobile && npm install
  6. npx expo start
```

---

## Phase 2 Handoff — Meal Library & Food Search

### Depends On
Phase 1 complete. `user_profiles` table exists. Auth working.

### Scope
The user's personal meal collection and the food search/scanning system. After this phase, users can build a library of meals, search for foods by name or camera, and browse their library. Suggestions come in Phase 5.

### Screens to Build
1. **Meal Library** — filterable by slot, sortable by recently used
2. **Meal Detail** — ingredients, macros, usage history, variations, edit/delete
3. **Create/Edit Meal** — name, slot tags, ingredient list with grams, auto-calculated totals
4. **Add Variation** — lighter/heavier version under a parent meal
5. **Food Search** — recent foods, API results, personal history
6. **Food Detail Card** — nutrition info, portion slider + number input
7. **Scan Entry Point** — one Scan button, three camera modes

### Key Rules
- Meal variations live under one parent — not as separate meals
- Library shows pantry match 🟢🟡🔴 on every card — wire the logic now, show "pantry not set up" state until Phase 3
- Scan button: one button → camera → three mode tabs (Scan Food / Barcode / Food Label)
- Modes switch without closing the camera
- Barcode not found → immediately offer label scan — no dead ends
- Label scan always shows extracted values before saving — never auto-saves
- Incomplete nutrition data: never fill with zero silently — flag it, offer three options
- Slider + number input always together, always in sync

### Database Tables to Create
```
meals (id, user_id, name, slot[], tags[], is_base_meal)
meal_variations (id, meal_id, name, variation_type)
meal_ingredients (meal_id, variation_id, food_id, grams)
meal_prep_log (id, user_id, meal_id, servings_made, made_on, servings_remaining)
foods (id, api_source, api_id, name, brand, calories_per_100g,
       protein_per_100g, carbs_per_100g, fat_per_100g, fiber_per_100g,
       data_quality, last_verified_at, search_count)
user_custom_foods (id, user_id, name, brand, calories_per_100g,
                   protein_per_100g, carbs_per_100g, fat_per_100g,
                   source, raw_ocr_text, photo_url, created_at)
user_food_history (user_id, food_id, times_used, last_used_at, typical_grams)
```

### Definition of Done
- [ ] User can create a meal with multiple ingredients
- [ ] Macros auto-calculate as ingredients are added
- [ ] Meal variations work under one parent meal
- [ ] Library filterable by slot, sortable by recently used
- [ ] Pantry match shows on every card (empty state for Phase 3)
- [ ] Food search: cache → Open Food Facts → USDA order
- [ ] ★ Verified and ⚠️ Unverified badges display correctly
- [ ] Incomplete data flagged — never silently zero'd
- [ ] Slider + number input synced in real time
- [ ] Scan button opens camera with three mode tabs
- [ ] Barcode not found → label scan offered immediately
- [ ] Label scan shows extracted values before saving
- [ ] Custom foods saveable
- [ ] Recent foods surface before API results
- [ ] Meal prep tagging with serving count works

### Decisions Locked — Do Not Revisit
- One Scan button, three camera modes — not three separate buttons
- Slider + number input always together — never one without the other
- Variations under one parent meal — not separate library entries
- Open Food Facts first, USDA fallback — not the other way around
- Never silently fill missing nutrition data with zero

### Open Questions
- iOS barcode only for Phase 2, or Android simultaneously?
- Open Food Facts rate limits — need a backend proxy?

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Decisions made outside original scope:
Bugs or known issues:
API keys and where stored:
Open Food Facts rate limit situation:
```

---

## Phase 3 Handoff — Pantry Management

### Depends On
Phases 1 and 2 complete. `foods` and `meals` tables exist. Food search working.

### Scope
The user's live fridge, shelf, and freezer. After this phase, pantry match on meal cards becomes real, expiry alerts work, freezer thaw planning works, and grocery haul photo is functional.

### Screens to Build
1. **Pantry Home** — three-tier view, expiry alerts, "What Can I Make?" shortcut
2. **Add Item (Individual)** — search or scan, set tier, set expiry
3. **Grocery Haul Photo Flow** — snap/upload → AI review → tier & expiry → confirmation
4. **What Can I Make Right Now?** — full match / missing 1 / missing 2+ views
5. **Shopping List** — auto-generated, shareable, clearable

### Key Rules
- Three tiers: Always Have (never expires) / Have Right Now (time-limited) / Freezer (thaw time)
- First-time setup: quick-pick grid of common staples — not a blank search
- Grocery haul photo: groups items by AI confidence (high = pre-checked, lower = confirm, unidentified = flag)
- Thaw reminders fire evening before — not morning of
- Thaw reminders only fire if a meal in the plan uses that item — no phantom reminders
- Cook-from-frozen items (veg, fruit) are always available — never block suggestions
- Pantry match on meal library cards (built as placeholder in Phase 2) now wires to live data

### Database Tables to Create
```
pantry_items (id, user_id, food_id, tier, quantity_grams, status,
              thaw_hours, thaw_state, thaw_started_at, thaw_ready_at,
              added_at, expires_at, added_via, confidence_score, user_confirmed)
thaw_reminders (id, user_id, pantry_item_id, meal_id, remind_at,
                scheduled_meal_date, status)
pantry_bulk_imports (id, user_id, photo_url, items_detected, items_confirmed,
                     items_rejected, input_method, imported_at)
shopping_list_items (id, user_id, food_id, source, added_at, checked_off_at)
pantry_history (id, user_id, food_id, action, logged_at)
```

### Definition of Done
- [ ] All three tiers display and behave correctly
- [ ] First-time setup uses quick-pick grid
- [ ] Expiry auto-set by food type, always editable
- [ ] Expiry alerts fire within 2 days of expiry
- [ ] Expiring items prioritized in "What Can I Make?" view
- [ ] Freezer thaw times correct
- [ ] Thaw reminders only fire for items linked to a planned meal
- [ ] Frozen veg/fruit always available
- [ ] Grocery haul photo flow works end to end
- [ ] AI confidence levels display correctly
- [ ] What Can I Make? shows correct buckets
- [ ] Missing ingredient tap → shopping list
- [ ] Shopping list shareable
- [ ] Pantry match on meal cards now live

### Decisions Locked — Do Not Revisit
- Three tiers — Freezer is distinct from Have Right Now
- Thaw reminders fire in the evening — not morning of
- Cook-from-frozen items never block suggestions
- High confidence grocery items don't need individual review

### Open Questions
- Claude Vision prompt for grocery haul — needs tuning during build
- Android barcode support in this phase or later?

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Decisions made outside original scope:
Bugs or known issues:
Claude Vision prompt used for grocery haul:
```

---

## Phase 4 Handoff — Daily Log & Dynamic Slot Budgeting

### Depends On
Phases 1, 2, and 3 complete. User has a goal, meal library, and pantry.

### Scope
The screen users open every day. Pre-calculated slot budgets, real-time readjustment as meals are logged, overage flag and resolution options, and the rollover system.

### Screens to Build
1. **Home / Daily Log** — 4 slots, calorie + macro progress, water tracker
2. **Slot Detail / Swap Picker** — alternatives for a suggested meal slot
3. **Food/Meal Search for Logging** — search with remaining budget shown
4. **Real-Time Overage Flag** — fires when selected meal exceeds budget
5. **Portion Adjustment** — slider + number input, portion scaling
6. **Log Anyway Options** — rollover / reset / go back
7. **Quick Log** — long-press slot bottom sheet
8. **Day Close Summary** — end of day recap, rollover balance, tomorrow's target

### Key Rules

**Slot budget math:**
```
Default split: Breakfast 22% / Lunch 30% / Dinner 35% / Snack 13%
When a meal is logged:
  overage = logged_kcal − slot_budget
  adjustment per remaining slot = overage × (slot_budget / sum_of_remaining_budgets)
  new_slot_budget = original_slot_budget − adjustment
Same logic for macros. Same logic when under budget (surplus rolls forward).
```

**Rollover system:**
```
Rollover mode: under → carry forward / over → deduct tomorrow
Max bank: +300 kcal · Max deduction: −300 kcal/day
If debt > 300: spread across 2 days
Minimum floor: 1,200 kcal (women) / 1,500 kcal (men)
Daily Reset: closing_balance always 0
Weekly Budget: track weekly_total vs (target × 7)
```

### Database Tables to Create
```
day_plans (id, user_id, date, status)
day_plan_meals (day_plan_id, meal_id, slot, portion_multiplier)
meal_slot_budgets (daily_log_id, slot, original_kcal_budget, adjusted_kcal_budget,
                   original_protein_budget, adjusted_protein_budget,
                   original_carbs_budget, adjusted_carbs_budget,
                   original_fat_budget, adjusted_fat_budget, last_adjusted_at)
daily_logs (id, user_id, date, base_target_kcal, effective_target_kcal,
            rollover_adjustment_kcal, closing_balance_kcal,
            total_eaten_kcal, water_glasses, notes)
meal_log_entries (id, daily_log_id, meal_id, slot, portion_multiplier,
                  logged_kcal, logged_protein, logged_carbs, logged_fat,
                  entry_type, input_method, confidence_score,
                  user_adjusted, logged_at)
```

### Definition of Done
- [ ] Home screen shows 4 slots with correct budgets
- [ ] All slot states display correctly (💡 ✅ ➕ ⏭️)
- [ ] Overage flag fires immediately on meal selection over budget
- [ ] Remaining slot budgets and macros recalculate after every logged meal
- [ ] Portion adjustment has slider + number input, synced in real time
- [ ] Quick log works on long-press
- [ ] Rollover carries correctly to next day's effective target
- [ ] Daily Reset and Weekly Budget modes work correctly
- [ ] Minimum calorie floor enforced
- [ ] Day close summary correct

### Decisions Locked — Do Not Revisit
- 4 fixed slots — not flexible
- Rollover cap +300/−300 kcal — do not raise
- Minimum floors 1,200/1,500 kcal — do not lower
- Proportional redistribution is default
- Overage flag shows options — does not block logging

### Open Questions
- How should empty slots look before the suggestion engine exists in Phase 5?
- Water tracking default: glasses or ml?

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Decisions made outside original scope:
Bugs or known issues:
Where slot budget math lives (file path + function name):
```

---

## Phase 5 Handoff — Suggestion Engine & Manipulation Suggestions

### Depends On
All previous phases complete.

### Scope
The intelligence layer. The engine that fills each day's meal slots automatically and the system that suggests how to fix a meal that doesn't fit. This is the core product differentiator.

### What to Build

**Suggestion Engine** — runs every morning to fill all 4 slots:
```
Inputs: daily target, meal library, pantry (available + freezer ready),
        recent history (last 3 days), training/rest day, preference weights
Process:
  1. Filter meals by pantry availability
  2. Filter by recency (penalize last 3 days)
  3. Score by macro fit to slot budget
  4. Apply user preference weights
  5. Pick highest score per slot
  6. Verify total within ±50 kcal of target
  7. If not: adjust portion_multiplier to close gap
Output: day_plan with 4 meals + portion_multipliers
```

**Manipulation Suggestions** — three-layer system:
```
Layer 1: Variation check — lighter/heavier variation exists? Surface it first.
Layer 2: Ingredient swap — find pantry items in same food category,
         calculate delta, rank by (problem solved / taste disruption),
         never drop protein below goal, never suggest non-pantry items
Layer 3: Cross-slot adjustment — reduce/skip future slots,
         rank by least disruptive (cut snack before dinner)
```

**"I Don't Have That" Flow:**
```
1. Search pantry for same food category items
2. Surface matches immediately
3. User selects actual ingredient
4. Calculate adjusted grams to achieve similar result
5. Show exact grams + honest delta vs ideal swap
6. Prompt to add to pantry for next time
```

**Learning system:**
```
confirmed → score += 0.1
swapped   → score -= 0.05
skipped   → score -= 0.02
Items user consistently chooses over suggestions → elevated in future
```

### Database Tables to Create
```
meal_feedback (id, user_id, meal_id, day_plan_id, action, logged_at)
suggestion_weights (user_id, meal_id, score, last_updated)
swap_attempts (id, user_id, original_food_id, suggested_swap_food_id,
               actual_swap_food_id, original_grams, suggested_grams,
               actual_grams_used, kcal_saved_actual, input_method, logged_at)
```

### Definition of Done
- [ ] Engine fills 4 slots with makeable meals every morning
- [ ] Suggestions respect pantry, recency, and preference weights
- [ ] Total suggested day within ±50 kcal of target
- [ ] Feedback updates scores correctly
- [ ] Manipulation suggestions fire on overage
- [ ] Layer 1 runs before Layer 2
- [ ] Layer 2 never drops protein below goal
- [ ] Layer 2 only suggests pantry items
- [ ] "I Don't Have That" flow works end to end
- [ ] Adjusted quantity math is correct

### Decisions Locked — Do Not Revisit
- Suggestion engine is rule-based — not AI calls for every suggestion
- AI reserved for photo recognition and natural language — not core logic
- Pantry gates all suggestions — no exceptions
- Never drop protein below goal via swap — no exceptions
- Portion reduction cap at 50% — do not go lower

### Open Questions
- When does engine re-run mid-day? On every log? On demand? Scheduled?
- Minimum meal library size before suggestions are meaningful?

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Decisions made outside original scope:
Bugs or known issues:
Where suggestion engine lives in /packages/core:
Scoring algorithm details (or link to file):
```

---

## Phase 6 Handoff — Progress, Notifications & Settings

### Depends On
All previous phases complete. Daily logs, meal feedback, and body measurements exist.

### Scope
Progress tracking, notifications, and all settings screens. After this phase, the mobile app is feature-complete.

### Screens to Build
- Progress: Overview / Nutrition / Body / History tabs
- All settings screens (profile, macros, calories, food preferences, water, appearance, toggles, Apple Health, widgets)

### Key Rules

**Goal-specific display:**
```
Cut:      Weight as hero. Deficit adherence %.
Recomp:   Waist↓ + Arms/Chest↑ as hero. Weight shown small with "that's normal ✓"
Bulk:     Weight↑ + Arms/Chest↑ as hero. Surplus adherence %.
Maintain: Weight variance as hero. Target adherence %.
```

**Streaks:** Track logging days — not perfect days. Over-budget day still counts.

**Notifications:** Daily cap of 4. Priority order: streak at risk → thaw reminder → expiry → daily plan → meal reminder → weekly check-in → water → insights. Quiet hours 10pm–7am. Vacation mode protects streaks.

**Settings:** Dietary style = radio (mutually exclusive). Allergies = toggles (multi-select). "No allergies" turns off all others.

### Database Tables to Create
```
weekly_summaries (id, user_id, week_start, avg_kcal, days_logged,
                  days_on_target, avg_protein, avg_carbs, avg_fat,
                  protein_days_hit, rollover_balance, overload_status, generated_at)
insights (id, user_id, insight_type, message, data_context,
          generated_at, dismissed_at)
notification_settings (user_id, meal_reminders_on, breakfast_time, lunch_time,
                       dinner_time, snack_time, smart_timing, daily_plan_on,
                       daily_plan_time, pantry_alerts_on, water_reminders_on,
                       water_interval_hrs, water_start_time, water_end_time,
                       weekly_checkin_on, checkin_day, checkin_time,
                       milestones_on, insights_on, quiet_hours_start,
                       quiet_hours_end, daily_cap, paused_until)
notification_log (id, user_id, type, sent_at, action_taken, actioned_at)
```

### Definition of Done
- [ ] All four progress tabs show correct goal-specific data
- [ ] Recomp users see weight de-emphasized with "that's normal ✓"
- [ ] Streaks count logging days (not perfect days)
- [ ] Notification daily cap of 4 enforced with correct priority order
- [ ] Vacation mode pauses all and protects streak
- [ ] Quiet hours 10pm–7am respected
- [ ] All settings screens save correctly
- [ ] Circular macro ring and auto-adjust toggle work
- [ ] Food preferences (radio) and allergies (toggles) affect suggestion engine
- [ ] Apple Health reads and writes bidirectionally
- [ ] Widgets configured (small / medium / large)
- [ ] CSV export, shareable card, PDF report all work
- [ ] Smart insights generate and never repeat within 60 days
- [ ] Weekly summary generates every Monday

### Decisions Locked — Do Not Revisit
- Dietary style radio, allergies toggles — not interchangeable
- Notification daily cap is 4 — do not raise
- Streaks count logging, not perfection
- Insights are weekly digest only — never daily push
- "No allergies" toggle turns off all others

### Open Questions
- Which chart library for trend graphs?
- Weekly summary generates at midnight Sunday or Monday morning?

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Decisions made outside original scope:
Bugs or known issues:
Push notification service used:
Chart library used:
Apple Health integration approach:
App Store submission status:
```

---

## Phase 7 Handoff — Web Version

### Depends On
Phases 1–6 complete. Mobile app shipped. `/packages/core` and `/packages/db` fully built and tested.

### Scope
A web version built in Next.js, sharing all business logic from the shared packages. The UI adapts for browser — not a pixel-perfect port of mobile.

### What Changes on Web

| Feature | Mobile | Web |
|---|---|---|
| Barcode scan | ✅ | ❌ |
| Label scan | ✅ | ❌ |
| Take photo | ✅ | ❌ |
| Upload photo | ✅ | ✅ |
| Apple Health | ✅ | ❌ |
| Dynamic Island | ✅ | ❌ |
| Siri shortcuts | ✅ | ❌ |
| Home screen widgets | ✅ | ❌ |
| Push notifications | ✅ | Browser notifications |
| Offline support | ✅ | 🟡 Limited |

**Key principle:** Business logic does not change. Suggestion engine, macro math, and Supabase queries are identical. Only the UI layer adapts.

### Completion Report
```
Date completed:
Agent notes:
What was actually built vs scope:
What was deferred and why:
Vercel project URL:
Environment variables needed:
```

---

## How to Start a Phase as a New Agent

1. Open this document (`smart-calories-plan.md`)
2. Find your phase in the Phase Status Tracker and update it to 🔄 In progress
3. Read every Completion Report above your phase — that's your full context
4. Read your phase's handoff section — scope, screens, rules, tables, definition of done
5. Read the Established Conventions — they apply to every phase without exception
6. Build
7. Before stopping — fill in your Completion Report and update the Status Tracker
