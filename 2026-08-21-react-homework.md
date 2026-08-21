# React Homework — 2026-08-21

Before this: `2026-08-20-react-missions.md` (Add, controlled input, delete with `.filter()`, `useEffect`).

You already found a real bug while doing mission 4 from that file: the delete button *looks* broken, but the actual `handleDeletePlace` code is correct. The bug is somewhere else. This homework walks you through finding it and fixing it yourself, step by step, so the concept of "what counts as state" really sticks.

## Why does `useState` have to be called inside the component function?

Every `<App />` you see on screen is one *call* to the `App` function. React doesn't just run `App()` once — it re-runs the whole function every time something changes, to figure out what the new UI should look like. That's the part that trips people up: if `App()` runs over and over, how does `visitedPlaces` remember its value between runs instead of resetting to the initial array every time?

The answer is that `useState` isn't really "a variable inside the function" — it's a lookup into storage React keeps *outside* the function, attached to that specific component instance (its "fiber," if you want the real term). When you write:

```js
const [visitedPlaces, setVisitedPlaces] = useState(VISITED_PLACES)
```

on the very first render, React creates a slot for this component and stores `VISITED_PLACES` in it. On every render after that, calling `useState(...)` again doesn't create a new slot — it just hands you back whatever is currently in that same slot, ignoring the argument you passed. That's why the initial value only "matters" once.

This is also exactly why hooks have a rule: **call `useState` (and other hooks) at the top level of the component, never inside an `if`, a loop, or a nested function.** React doesn't track slots by variable name — it tracks them by *call order*. The first `useState` call in a render fills slot 0, the second fills slot 1, and so on. If you put a `useState` call inside a conditional, the call order can shift between renders (e.g. it runs on render 1 but gets skipped on render 2), and React ends up handing your component the wrong slot's value — silently, no error, just state that mysteriously belongs to a different variable. Calling it inside a plain function that's called conditionally (`if (x) doSomething()` where `doSomething` calls `useState`) has the exact same problem. This is *why* it has to be called directly in the component body: that's the only place React can guarantee the call order stays stable across renders.

## How does React know something changed?

This is the piece that makes `handleAddPlace`/`handleDeletePlace` work at all. Nothing about calling `setVisitedPlaces(...)` is special JavaScript — it's a plain function call. What makes it trigger a re-render is entirely inside React's implementation:

1. Calling the setter (`setVisitedPlaces(newArray)`) tells React "the value in this component's slot should become `newArray`."
2. React compares the new value to the old one (`Object.is` under the hood — basically `===`). If they're different, React schedules a re-render of that component (and its children).
3. On the next render, when your component's code reaches `useState(VISITED_PLACES)` again, React hands back the *new* value from the slot — `newArray` — not the original argument.

This is exactly why immutability matters (mission 2/4 from last time): `.push()` or `.splice()` mutate the *same* array object in memory — the reference never changes, so `Object.is(old, new)` is `true`, and React thinks "nothing changed," skipping the re-render. `.filter()` and `[...arr, x]` create a brand-new array object, so the reference is different, `Object.is` returns `false`, and React knows to re-render. React never inspects the *contents* of your array to decide whether to update — it only compares the reference. That's the whole trick.

## Step 0 — Reproduce and observe (no code yet)

1. Run the app. You land on the home tab (`activeTab === 'potato'`) — you should see "Lucy" and "Matilda".
2. Click ✕ next to one of them. Note what happens (or doesn't).
3. Click the "Visited" tab, then click ✕ next to "Zoomak" (or whichever place you still have). Note what happens.
4. Go back to the home tab.

Write down (mentally or in a comment) what's different between step 2 and step 3. Same button, same `onDelete` handler — different result. That difference is the whole bug.

## Step 1 — Find where each list actually comes from

Open `src/App.jsx` and look at the `switch (activeTab)` block. For each case, answer: **is `places` pointing at a `useState` variable, or is it a plain array/object literal created fresh every render?**

- `case 'visited'`
- `case 'saved'`
- `case 'top'`
- `default`

You should find that exactly one of these is *not* backed by state. That's the one where delete silently does nothing.

**Concept check:** why does it matter whether the array is `useState`-backed? Re-read the "Why state, not a plain variable?" note from the 2026-08-20 file. A plain literal in the `default` case gets rebuilt from scratch on *every single render* — there's no persistent identity for React (or you) to remove something from. `.filter()` on it would technically work and return a shorter array, but nothing stores that result anywhere, so the next render just rebuilds the original two again.

## Step 2 — Give the home tab real state

In `App.jsx`, add a new piece of state (same shape as `visitedPlaces`) that holds the two home-tab placeholders ("Lucy" and "Matilda", with their current `photoCount`/`rating` values). Then update the `default:` case in the `switch` to read from that new state instead of the hardcoded array literal.

**Predict before you run it:** after just this change (no handler changes yet), if you click ✕ on Lucy, will it disappear? Why or why not — what's still missing? Run it and check your prediction.

## Step 3 — One handler, two possible targets

`handleDeletePlace` currently always removes from `visitedPlaces`, no matter which tab is active. Now that the home tab has its own state, that's wrong for it — you need the handler to remove from *whichever* list is currently on screen.

Modify `handleDeletePlace` so it checks `activeTab` and calls the matching setter (the home state's setter when `activeTab === 'potato'`, `setVisitedPlaces` otherwise). You don't need to touch `PlaceList.jsx` or `PlaceCard.jsx` at all for this — the fix is entirely inside `handleDeletePlace`.

Test all four tabs again. Home and Visited should now both delete correctly. ("Saved" is still an empty array — nothing to test there yet. "Top" reads from `visitedPlaces` too, so deleting from there should also work and should be reflected if you flip back to "Visited".)

**Concept check — this is the core lesson of today:** a single event handler in React isn't tied to one state variable by default. *You* decide, in the handler's own logic, which piece of state a given action should update. `activeTab` itself is state that your handler reads to make that decision — state can act as a switchboard for other state.

## Step 4 — Make "Add" follow the same rule

Right now the Add button has the exact same bug `handleDeletePlace` had before Step 3 — it's hardcoded to always call `setVisitedPlaces`, no matter which tab is active.

**Before writing any code, predict:** if you're on the "Top" tab and click Add, should the new place actually get added anywhere? (Think back to Step 1 — where does the "Top" tab's data come from? Is there a state backing it at all?)

Your task: make clicking Add put the new place into whichever list is currently active, the same way you just fixed delete.

- Pull the button's inline `onClick` logic out into its own named function (e.g. `handleAddPlace`) — it'll be easier to branch on `activeTab` that way, same as `handleDeletePlace`.
- Branch on `activeTab` and call the right setter for `'potato'` vs `'visited'`.
- Decide for yourself what should happen if `activeTab` is `'saved'` or `'top'` when Add is clicked, and implement that (hint: is there any state you could actually add into for those tabs right now?).

Test it: add a place while on "Home", switch to "Visited" and confirm it did *not* leak over there (and vice versa). Then try Add on "Top" and "Saved" and see if your handling of those matches what you predicted.

**Concept check:** once it's working, look at `handleAddPlace` and `handleDeletePlace` side by side. Do they end up with the same shape — read `activeTab`, decide which setter to call? That's not a coincidence; any action tied to "whichever list is currently on screen" needs this same branch. It's also a hint for quiz question 1 below: if this `if/else`-per-action pattern shows up twice already, that's a sign the underlying data shape (separate named states per tab) might want to change.

## Step 5 — Break it on purpose, then explain why

Temporarily change your Step 3 fix so `handleDeletePlace` always uses `visitedPlaces` again, but leave the home state declared and rendered. Click ✕ on the home tab.

In a sentence or two (comment, notebook, whatever), explain *why* nothing visibly breaks (no error) but also nothing gets deleted. This is the same silent-failure shape as mission 2 and mission 4 from the previous file — mutating/updating the wrong thing produces no error, just a UI that quietly doesn't match what you expected. Then put the real fix from Step 3 back.

## Step 6 — Quiz (answer in your own words, no running code needed)

1. If you had *three* independently-deletable lists instead of two, would the `if/else` in Step 3 still be a reasonable approach, or would it get awkward? What's one way you could restructure the data so `handleDeletePlace` doesn't need to know about every tab by name? (You don't have to implement this — just describe the idea. Hint: what if all tabs' places lived in one object/state, keyed by tab name?)
2. `SAVED_PLACES` is still `const SAVED_PLACES = []`, not state. If you added a "save" button right now that tried `setSavedPlaces(...)`, would it work? What's the minimum change needed before it could?
3. Why did the bug never show up as a crash or console error? What does that tell you about the kinds of bugs `useState` protects you from, and the kinds it doesn't?
