# Lesson 4 — Multiple Components & Prop-free State Sharing

## The Problem Redux Solves

Imagine you need `TodoStats` (a sibling component) to display the todo count.
Without Redux, you'd have to lift state to a parent and pass it down as props:

```
App (holds state)
  ├── TodoList  (receives todos as prop)
  └── TodoStats (receives todos as prop)
```

With deeper trees this becomes **prop drilling** — passing props through components
that don't use them just to reach a component that does.

## The Redux Solution

Any component can connect directly to the store, anywhere in the tree:

```jsx
// TodoStats.jsx — no props at all
function TodoStats() {
  const todos = useSelector(state => state.todos)
  const done  = todos.filter(t => t.done).length
  return <div>{todos.length} total / {done} done</div>
}
```

No props. No parent re-structuring. Just `useSelector`.

---

## How useSelector Works Under the Hood

```
store.subscribe(() => {
  const newValue = selector(store.getState())
  if (newValue !== prevValue) {
    re-render the component
  }
})
```

React-Redux subscribes each `useSelector` call to the store. When state changes,
it re-runs your selector. If the result changed (by reference), it triggers a re-render.

This is why you must return *new* objects/arrays from reducers — same reference = no re-render.

---

## Your TODOs

**TodoStats.jsx (TODOs 1–3):**
1. Use `useSelector` to read `state.todos`
2. Compute `total`, `done`, `remaining`
3. Render `"X total / Y done / Z remaining"` in a `<div className="stats">`

**actions.js + reducer.js + TodoApp.jsx (TODOs 4–5):**
4. Add `CLEAR_COMPLETED` constant and `clearCompleted()` action creator
5. Handle `CLEAR_COMPLETED` in the reducer (filter out done todos)
6. Add the "Clear completed" button in `TodoApp.jsx`

**When done:** the stats bar updates live as you add/toggle/delete todos, with no props passed.

---

## What's Next

All state still lives in a single reducer. In **Lesson 5**, we'll split it into
separate **slices** using `combineReducers` and add a filter feature.
