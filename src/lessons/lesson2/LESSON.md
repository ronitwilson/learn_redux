# Lesson 2 — Reducers

## The Mental Model

A reducer answers one question: **"Given the current state and this action, what should the new state be?"**

```js
function todosReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return { ...state, todos: [...state.todos, newTodo] }
    default:
      return state
  }
}
```

---

## Three Rules of Reducers

### 1. Never mutate state

```js
// BAD — mutates the array in place:
state.todos.push(newTodo)
return state

// GOOD — creates a new array:
return { ...state, todos: [...state.todos, newTodo] }
```

Why? Redux uses reference equality to detect changes. If you return the same object
reference, nothing knows the state changed, and your UI won't re-render.

### 2. Always return state in the default case

```js
default:
  return state   // unknown action → state unchanged
```

Without this, dispatching any action your reducer doesn't know about returns `undefined`.

### 3. Use the default parameter for initial state

```js
function todosReducer(state = initialState, action) { ... }
```

When Redux first creates the store, it dispatches an `@@INIT` action. The `state`
parameter is `undefined`, so the default kicks in and gives you your starting state.

---

## useReducer — the Bridge to Redux

React's `useReducer` hook takes your reducer function:

```js
const [state, dispatch] = useReducer(todosReducer, { todos: [] })
```

- `state` is the current state (same as `store.getState()` in Redux)
- `dispatch` sends an action to the reducer (same as `store.dispatch()` in Redux)

The difference: `useReducer` state is local to one component. Redux makes it global.

---

## Immutability Patterns

| Operation | Bad (mutation) | Good (new object) |
|-----------|---------------|-------------------|
| Add item  | `arr.push(x)` | `[...arr, x]` |
| Remove item | `arr.splice(i, 1)` | `arr.filter(t => t.id !== id)` |
| Update item | `arr[i].done = true` | `arr.map(t => t.id === id ? {...t, done: true} : t)` |
| Update object field | `state.count = 1` | `{ ...state, count: 1 }` |

---

## Your TODOs

1. Open `reducer.js` — handle `TOGGLE_TODO` (TODO 1) and `REMOVE_TODO` (TODO 2), add the default case (TODO 3).
2. Back in `TodoApp.jsx` — add the checkbox (TODO 4) and delete button (TODO 5).

**When done:** you should be able to add, check/uncheck, and delete todos.

---

## What's Next

`useReducer` keeps state local. In **Lesson 3**, we'll use Redux's `createStore` and
React-Redux's `Provider` to make the same state accessible from *any* component in the tree.
