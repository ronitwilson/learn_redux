# Lesson 3 — The Redux Store

## The Mental Model

The store is a black box that:
1. Holds the current state
2. Accepts dispatched actions
3. Runs the reducer to produce new state
4. Notifies subscribers

You never read or write state directly — you go through the store's API.

---

## createStore

```js
import { createStore } from 'redux'
import { todosReducer } from './reducer.js'

const store = createStore(todosReducer)
```

The store exposes three methods:

```js
store.getState()        // → { todos: [...] }
store.dispatch(action)  // sends an action → runs reducer → updates state
store.subscribe(fn)     // fn() called after every dispatch
```

---

## Connecting React to Redux

### Provider

`Provider` is a React component from `react-redux` that makes the store available
to every component inside it via React Context:

```jsx
import { Provider } from 'react-redux'

<Provider store={store}>
  <App />
</Provider>
```

### useSelector — reading state

```js
const todos = useSelector(state => state.todos)
```

- Runs your selector function against current state
- Re-renders the component whenever the selected value changes
- The argument to your selector is the raw Redux state object

### useDispatch — sending actions

```js
const dispatch = useDispatch()
dispatch(addTodo('Buy milk'))
```

- Returns the store's `dispatch` function
- You call it with an action object (or an action creator's return value)

---

## The Dispatch Cycle

```
dispatch(addTodo('Buy milk'))
         ↓
  reducer(currentState, { type: 'ADD_TODO', payload: 'Buy milk' })
         ↓
  new state stored in the store
         ↓
  useSelector subscribers re-render
```

---

## Your TODOs

All in `TodoApp.jsx`:

1. Replace `const todos = []` with `useSelector(state => state.todos)`
2. Add the toggle checkbox wired to `dispatch(toggleTodo(todo.id))`
3. Add the delete button wired to `dispatch(removeTodo(todo.id))`

**When done:** open Redux DevTools (browser extension) — you'll see every action
and can time-travel to any previous state.

---

## What's Next

Right now everything lives in one component. In **Lesson 4**, we'll add a second
component that reads from the same store without receiving any props — no prop drilling.
