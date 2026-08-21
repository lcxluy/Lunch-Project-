# React Practice Missions — 2026-08-20

Before this: finish `2026-08-13-react-homework.md` if you haven't (Top Rated tab, `PlaceCount.jsx`, 🏆 badge, "New!" for `rating: -1`). These missions build on top of that file existing.

Like last time, every mission edits a file that already exists — no new files this round.

## New concepts you'll touch

- **Why state, not a plain variable?** — Mutating a plain array or variable (`.push(...)`) changes the value in memory, but React has no way of knowing something changed, so the screen doesn't re-render. `useState` gives you a value *and* a setter function; calling the setter is how you tell React "this changed, please re-render." Mission 2 below makes you watch this fail before mission 3 fixes it — that's the whole reason `activeTab` worked automatically back in mission 4 of the first file: plain variables can't trigger a re-render, only state can.
- **Controlled input** — an `<input>` whose value comes from state (`value={text}`) and whose changes update that state (`onChange={(e) => setText(e.target.value)}`). React, not the browser, owns what's typed.
- **Immutable array updates** — you never mutate an array in place (`.push`). To add/remove, you make a *new* array (`[...places, newPlace]`, `places.filter(...)`) and pass it to `setState`.
- **`useEffect`** — runs code *after* a render, in response to something changing. Used for side effects (things outside of "render some UI"), like syncing to `localStorage` or setting `document.title`.
- **`localStorage`** — a small key/value store built into the browser, tied to your site's origin (e.g. `localhost:5173`). It's not React at all — it's a plain browser API (`localStorage.setItem(key, value)` / `getItem(key)`) that only stores strings, and it survives page refreshes and browser restarts (unlike React state, which resets to its initial value every time the page reloads). That's why you `JSON.stringify` your array before saving and `JSON.parse` it back when reading.

---

## Missions

### 1. Add a controlled input (no logic yet)
In `src/App.jsx`, add a new piece of state near the top of the component:
```js
const [newPlaceName, setNewPlaceName] = useState('')
```
Then add this JSX anywhere inside the `<div className="phone">`, e.g. right above `<PlaceList places={places} />`:
```jsx
<input
  value={newPlaceName}
  onChange={(e) => setNewPlaceName(e.target.value)}
  placeholder="New place name"
/>
```
Save, click into the input, and type. Nothing happens with the data yet — just watch it work like a normal input.

**Why it matters:** this is the first input you've built where React reads *and* writes the value on every keystroke, instead of the browser handling it alone.

### 2. Add a button that mutates the plain array — and watch it *not* work
`VISITED_PLACES` is still a plain constant, not state. Add a button anyway, right after the `<input>`, that pushes directly into it:
```jsx
<button onClick={() => {
  if (!newPlaceName.trim()) return
  VISITED_PLACES.push({ name: newPlaceName, photoCount: 0, rating: -1 })
  setNewPlaceName('')
}}>
  Add
</button>
```
Type a name, click Add. Notice: nothing appears. Now click over to the "Saved" tab and back to "Visited" — your new place suddenly shows up.

**Why it matters:** the data *did* change (`.push` mutated the real array in memory) — but React had no way of knowing, so it didn't re-render. The place only appeared once you clicked a tab, because *that* click changed `activeTab` state and triggered a re-render for an unrelated reason, which happened to also pick up your mutated array. This is exactly the bug state is designed to prevent.

### 3. Fix it: turn `VISITED_PLACES` into state
Change the constant:
```js
const VISITED_PLACES = [ ... ]
```
into state:
```js
const [visitedPlaces, setVisitedPlaces] = useState([
  { name: 'Zoomak', photoCount: 2, rating: 9.8 },
  { name: 'Suyo Modern Peruvian', photoCount: 3, rating: 9.6 },
  { name: 'Viet Sub', photoCount: 1, rating: 10.0 },
])
```
Update the `switch` statement to use `visitedPlaces` instead of `VISITED_PLACES`. Then fix your Add button to stop mutating and use the setter instead:
```jsx
<button onClick={() => {
  if (!newPlaceName.trim()) return
  setVisitedPlaces([...visitedPlaces, { name: newPlaceName, photoCount: 0, rating: -1 }])
  setNewPlaceName('')
}}>
  Add
</button>
```
Type a name, click Add — the card should appear immediately, no tab-switching required.

**Why it matters:** `[...visitedPlaces, newPlace]` builds a brand new array and hands it to `setVisitedPlaces`, which is what tells React "re-render now." Compare this directly to mission 2 — same goal, but now it works the moment you click, because state (not a plain variable) is what React watches for changes.

### 4. Delete a place — mutate first, watch it fail again
Open `src/components/PlaceList.jsx`. Add a prop and a button:
```jsx
export default function PlaceList({ places, onDelete }) {
  if (places.length === 0) {
    return <p className="place-empty">Nothing here yet.</p>
  }

  return (
    <div className="place-list">
      {places.map((place) => (
        <div key={place.name} className="place-row">
          <PlaceCard {...place} />
          <button onClick={() => onDelete(place.name)}>✕</button>
        </div>
      ))}
    </div>
  )
}
```
Back in `App.jsx`, write the handler using `.splice()`, which removes an item **in place** (mutates the existing array) instead of returning a new one:
```js
function handleDeletePlace(name) {
  const index = visitedPlaces.findIndex((p) => p.name === name)
  visitedPlaces.splice(index, 1)
}
```
```jsx
<PlaceList places={places} onDelete={handleDeletePlace} />
```
Click a ✕. Notice: nothing disappears. Switch tabs and back — now it's gone. Same bug as mission 2, different array method.

**Fix it:** replace the handler body with `.filter()`, which returns a brand new array instead of mutating, and hand that to the setter:
```js
function handleDeletePlace(name) {
  setVisitedPlaces(visitedPlaces.filter((p) => p.name !== name))
}
```
Click a ✕ again — the card should vanish immediately, no tab-switching required.

**Why it matters:** `.splice()`/`.push()` mutate; `.filter()`/`[...arr, x]` don't. React only re-renders when you call the setter with a new value — `.filter()` naturally gives you one, `.splice()` doesn't. `PlaceCard.jsx` itself doesn't need to change at all — the delete button just wraps around it in `PlaceList`.

### 5. `useEffect` — keep the browser tab title in sync
In `App.jsx`, import `useEffect`:
```js
import { useState, useEffect } from 'react'
```
Then add, anywhere in the component body:
```js
useEffect(() => {
  document.title = `${places.length} places`
}, [places])
```
Switch tabs and add/delete places — check the browser tab title updates each time.

**Why it matters:** changing the tab title isn't "rendering UI," so it can't happen directly in the component body — it's a side effect. `useEffect` runs it after render, and `[places]` means "only re-run this when `places` changes."

### 6. Challenge — persist to `localStorage`
Make `visitedPlaces` survive a page refresh. Change its `useState` call to use a function instead of a plain array:
```js
const [visitedPlaces, setVisitedPlaces] = useState(() => {
  const saved = localStorage.getItem('visitedPlaces')
  return saved ? JSON.parse(saved) : [
    { name: 'Zoomak', photoCount: 2, rating: 9.8 },
    { name: 'Suyo Modern Peruvian', photoCount: 3, rating: 9.6 },
    { name: 'Viet Sub', photoCount: 1, rating: 10.0 },
  ]
})
```
Then add a second `useEffect` that saves on every change:
```js
useEffect(() => {
  localStorage.setItem('visitedPlaces', JSON.stringify(visitedPlaces))
}, [visitedPlaces])
```
Add a place, refresh the page, confirm it's still there.

**Why it matters:** ties together `useState`'s lazy initializer (the `() => ...` form runs only once, instead of reading `localStorage` on every render) with `useEffect` for syncing state to something outside React.
