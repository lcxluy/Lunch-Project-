# React Homework — 2026-08-13

You finished the first missions fast, so here's a harder set. Nothing here needs any new React concept — everything is a combination of what you already used: **components, props, `useState`, conditional logic (like your `switch`), and `.map()` over arrays**. The extra JavaScript array methods (`.filter`, `.sort`) are plain JS, not React — you're just telling an array what to do before handing it to `.map()`.

I noticed you already pushed things further than the original missions (a `Potato` tab, a `switch` statement, `rating: -1` placeholders for Lucy and Matilda). This homework builds directly on top of that — don't undo any of it.

---

## Homework

### 1. Add a real "Top Rated" tab
In `Tabs.jsx`, add one more entry to `TABS`, the same way you added `potato`:
```js
{ key: 'top', label: 'Top Rated', icon: '🏆' }
```

### 2. Make the tab actually filter and sort
In `App.jsx`, add a `case 'top':` to your `switch` statement. It should:
- take `VISITED_PLACES`,
- keep only the ones with `rating >= 9.7` (`.filter`),
- then sort them highest rating first (`.sort`).

Hint for the sort comparator: `(a, b) => b.rating - a.rating`.

This should end up as one expression assigned to `places`, e.g.:
```js
case 'top':
  places = VISITED_PLACES.filter(p => p.rating >= 9.7).sort((a, b) => b.rating - a.rating)
  break
```

### 3. Build a brand new component from scratch
Create `src/components/PlaceCount.jsx`. It should:
- accept a `count` prop,
- render a single line of text like `"3 places found"`.

You've already written components that take props (`ProfileInfo`, `PlaceCard`) — this one is no different, just simpler. Then import it into `App.jsx` and render it once, right above `<PlaceList places={places} />`, passing `places.length` as the `count` prop.

### 4. Conditional badge inside an existing component
In `PlaceCard.jsx`, show a `🏆` right after the restaurant name, but **only** when `rating >= 9.8`. You already wrote conditional logic once today (the `switch` in `App.jsx`) — this is the same idea, just written inline in JSX. Two ways to do it, pick either:
```jsx
{rating >= 9.8 && <span>🏆</span>}
```
or a ternary:
```jsx
{rating >= 9.8 ? <span>🏆</span> : null}
```

### 5. Challenge — handle your own test data properly
Your `default` case in the `switch` currently shows Lucy and Matilda with `rating: -1` as placeholders. A rating of `-1` isn't real — it's your "no rating yet" marker. Fix `PlaceCard.jsx` so that whenever `rating === -1`, it shows the text `"New!"` instead of the star and number. Every other rating should look exactly as before.

This forces you to combine everything above in one file: a prop (`rating`) driving conditional rendering (like your `🏆` badge), inside a component that's reused everywhere (like your `Potato` tab reuses `PlaceCard` through `places`).

---

## Done checklist
- [ ] "Top Rated" tab appears and only shows places rated 9.7+, highest first
- [ ] New `PlaceCount.jsx` component exists and shows the correct count on every tab (including Potato and Saved)
- [ ] Places rated 9.8+ show a 🏆 next to their name
- [ ] Lucy and Matilda (rating `-1`) show "New!" instead of a broken star rating
