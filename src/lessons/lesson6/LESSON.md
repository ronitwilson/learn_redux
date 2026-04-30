# Lesson 6 — Middleware & Async (redux-thunk)

## The Mental Model

By default, `dispatch` only accepts plain objects. Middleware wraps `dispatch`
to add superpowers. `redux-thunk` adds one: dispatch a **function** instead of an object.

```
Without thunk:   dispatch({ type: 'ADD_TODO', payload: text })  ✓
With thunk:      dispatch(fetchTodosThunk())                      ✓ (returns a function)
```

---

## The Middleware Signature

Every middleware uses the same three-level curried shape:

```js
const myMiddleware = store => next => action => {
  // do something before
  const result = next(action)  // pass to next middleware / reducer
  // do something after
  return result
}
```

- `store` — gives you `store.dispatch` and `store.getState`
- `next` — calls the next step in the chain
- `action` — the action being dispatched

`applyMiddleware(thunk, logger)` builds a chain:
```
dispatch → thunk → logger → reducer
```

---

## The Thunk Pattern

A thunk is a function that returns another function:

```js
export function fetchTodosThunk() {
  return async function(dispatch) {
    dispatch({ type: 'FETCH_TODOS_START' })
    try {
      const res  = await fetch('https://...')
      const data = await res.json()
      dispatch({ type: 'FETCH_TODOS_SUCCESS', payload: data })
    } catch (err) {
      dispatch({ type: 'FETCH_TODOS_ERROR', payload: err.message })
    }
  }
}
```

Usage — looks the same as any other dispatch:
```js
dispatch(fetchTodosThunk())
```

`redux-thunk` detects that the argument is a function, calls it with `dispatch`,
and lets it do async work and dispatch multiple times.

---

## The Loading Pattern

Async operations have three states — model all three in the reducer:

```js
initialState = { todos: [], loading: false, error: null }

case FETCH_TODOS_START:   return { ...state, loading: true, error: null }
case FETCH_TODOS_SUCCESS: return { ...state, loading: false, todos: action.payload }
case FETCH_TODOS_ERROR:   return { ...state, loading: false, error: action.payload }
```

In the UI: show spinner when `loading`, show error when `error`, show list otherwise.

---

## Your TODOs

**actions.js:**
1. Define `FETCH_TODOS_START`, `FETCH_TODOS_SUCCESS`, `FETCH_TODOS_ERROR` constants
4. Complete `fetchTodosThunk` — dispatch START, fetch, dispatch SUCCESS or ERROR

**reducer.js:**
2. Handle `FETCH_TODOS_SUCCESS` — set loading false, replace todos
3. Handle `FETCH_TODOS_ERROR` — set loading false, set error message

**TodoApp.jsx:**
5. Add `{loading && <p className="loading">Loading…</p>}`
6. Add `{error && <p className="error">{error}</p>}`
7. Wire the "Load sample todos" button to `dispatch(fetchTodosThunk())`

**When done:** clicking "Load sample todos" should show a brief loading state,
then populate the list with 5 todos from the API. Watch the console for the logger.

---

## What's Next

You've now written vanilla Redux with all its boilerplate. In **Lesson 7**, you'll see
how Redux Toolkit eliminates most of it — same concepts, far less code.
