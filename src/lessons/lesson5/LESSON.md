# Lesson 5 — combineReducers

## The Mental Model

As your app grows, one big reducer becomes hard to maintain. `combineReducers`
lets you split it into **slice reducers** — each responsible for one piece of state.

```js
const rootReducer = combineReducers({
  todos:   todosReducer,    // manages state.todos
  filters: filtersReducer,  // manages state.filters
})
```

The combined state shape mirrors your keys:

```js
{
  todos:   { todos: [...] },   // todosReducer's output
  filters: { status: 'all' },  // filtersReducer's output
}
```

---

## What combineReducers Actually Does

Under the hood it's roughly:

```js
function rootReducer(state = {}, action) {
  return {
    todos:   todosReducer(state.todos, action),
    filters: filtersReducer(state.filters, action),
  }
}
```

**Key insight:** every reducer is called on EVERY dispatch. When you dispatch `ADD_TODO`:
- `todosReducer` handles it and returns new state
- `filtersReducer` receives it too, hits its default case, and returns state unchanged

That's why the default case is mandatory — every reducer must handle unknown actions.

---

## The Nested Path Gotcha

```js
// Before combineReducers — state was flat:
useSelector(state => state.todos)   // the array

// After combineReducers — state is nested:
useSelector(state => state.todos.todos)   // the array
//                          ↑        ↑
//                 slice key         todosReducer's initialState.todos
```

This catches everyone the first time. When you add a slice key `todos`, the
reducer's output sits at `state.todos`, and that reducer's own `todos` field
sits at `state.todos.todos`.

---

## Your TODOs

**filtersReducer.js (TODOs 1–3):**
1. Import `SET_FILTER`
2. Handle `SET_FILTER` — `return { ...state, status: action.payload }`
3. Add the default case

**actions.js (TODOs 1–2):**
1. Define `SET_FILTER` constant
2. Write `setFilter(status)` action creator

**TodoApp.jsx (TODOs 4–6):**
4. Read `state.filters.status` with `useSelector`, import `setFilter`, wire filter buttons
5. Read `state.todos.todos` with `useSelector` (note the double `.todos`)
6. Compute `visibleTodos` from `todos` filtered by `status`

**When done:** filter buttons show "All / Active / Completed" and correctly filter the list.

---

## What's Next

The store only handles synchronous actions — clicking a button instantly updates state.
In **Lesson 6**, we'll use middleware and `redux-thunk` to handle async work like API calls.
