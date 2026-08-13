# React Practice Missions — 2026-08-13

You just got a working "DedupBeli" profile screen built out of small components. This file walks you through editing it yourself, step by step, so React concepts stick.

## Background: React concepts you'll touch

- **Component** — A JavaScript function that returns some UI (written in JSX, which looks like HTML mixed into JS). Every file in `src/components/` is one component. Big screens are built by combining small components, instead of writing one giant file.
- **JSX** — The HTML-looking syntax inside a component's `return (...)`. It's not real HTML — it gets compiled into JavaScript, but you can write it almost like HTML.
- **Props** ("properties") — Data passed *into* a component from its parent, like function arguments. Example: `<PlaceCard name="Zoomak" rating={9.8} />` passes `name` and `rating` as props into `PlaceCard`.
- **State** — Data a component *remembers* and can change over time (e.g. which tab is currently selected). Created with `useState`. When state changes, React automatically re-renders the screen with the new value — you never manually touch the DOM.
- **Hot reload** — When you save a file, the browser updates instantly without a manual refresh. This is a feature of the dev server (Vite), not React itself.

## Project map

```
src/
  App.jsx              — the top-level component; holds state and assembles everything
  components/
    Header.jsx         — top bar: title + bell icon
    ProfileInfo.jsx     — username, bio, avatar
    Tabs.jsx            — Visited / Saved buttons
    PlaceCard.jsx       — one restaurant: name, photo boxes, star rating
    PlaceList.jsx       — loops over an array of places, renders one PlaceCard per place
    BottomNav.jsx       — home / search / profile icons
  index.css             — all styling
```

Start the app with `npm run dev`, then open the printed `http://localhost:.../` URL. Keep it open in a browser tab while you do the missions below — every save updates it live.

---

## Missions

### 1. Edit a prop directly (Props)
Open `src/components/Header.jsx`. Change `"DedupBeli"` to your own app name. Save and watch the browser update instantly.

**Why it matters:** this is plain JSX text, not a prop yet — next mission turns it into one.

### 2. Add a new item to a list (Props + loops)
Open `src/App.jsx`. Find the `VISITED_PLACES` array near the top. Add a third object, e.g.:
```js
{ name: 'Your Favorite Place', photoCount: 1, rating: 10.0 }
```
A new card should appear automatically.

**Why it matters:** `PlaceList` doesn't know or care how many places exist — it just loops over whatever array it's given (`places.map(...)`) and renders one `PlaceCard` per item, passing each place's data down as props.

### 3. Change something inside a shared component
Open `src/components/PlaceCard.jsx`. Change the star emoji `⭐` to something else, like `🔥`.

**Why it matters:** every card on screen is the *same* `PlaceCard` component reused with different props. Editing the component changes every card at once — this is the whole point of components: write once, reuse everywhere.

### 4. Change the default state
Open `src/App.jsx`. Find:
```js
const [activeTab, setActiveTab] = useState('visited')
```
Change `'visited'` to `'saved'`, save, and reload the page.

**Why it matters:** `useState('visited')` means "remember a value, starting at `'visited'`." `activeTab` is the current value; `setActiveTab` is the function you call to change it (used inside `Tabs.jsx` when you click a tab). This is React's core idea: state changes → screen re-renders automatically.

### 5. Change styling
Open `src/index.css`. Find `.profile-avatar` and change:
```css
background: #d9f2d9;
```
to any other color code, e.g. `#ffd6e8`.

**Why it matters:** components handle *what* shows up and *behavior*; CSS classes handle *appearance*. Keeping them separate is why you can restyle the whole app without touching component logic.

### 6. Challenge — combine what you learned
`SAVED_PLACES` in `src/App.jsx` is currently an empty array (`[]`). Add one or two place objects to it (same shape as `VISITED_PLACES`). Click the "Saved" tab in the browser — your new places should show up there instead of the "Nothing here yet." message.

**Why it matters:** this ties together props (data going into `PlaceCard`), state (which tab is active), and conditional rendering (`PlaceList` shows an empty message when the array has no items).
