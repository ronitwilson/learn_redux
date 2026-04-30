# Lesson 7 — Redux Toolkit (RTK)

## The Mental Model

RTK is the **official, recommended** way to write Redux. It doesn't change the
concepts — actions, reducers, store, middleware all work the same way underneath.
It just eliminates the boilerplate you've been writing manually.

Compare:

| Vanilla Redux (Lessons 1–6) | RTK (Lesson 7) |
|-----------------------------|----------------|
| `export const ADD_TODO = 'ADD_TODO'` | auto-generated |
| `export function addTodo(text) { return { type: ADD_TODO, payload: text } }` | auto-generated |
| Manual `switch` reducer | Immer-powered functions |
| `createStore` + `applyMiddleware(thunk)` | `configureStore` (thunk included) |
| Manual pending/fulfilled/rejected cases | `createAsyncThunk` |

---

## createSlice

`createSlice` takes a name, initial state, and an object of reducer functions.
It auto-generates action creators and action type strings:

```js
const counterSlice = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: {
    increment(state) { state.count += 1 },  // Immer — looks like mutation, isn't
    decrement(state) { state.count -= 1 },
  },
})

// Auto-generated:
counterSlice.actions.increment()  // → { type: 'counter/increment' }
counterSlice.actions.decrement()  // → { type: 'counter/decrement' }
```

The action type format is always `'sliceName/reducerName'`.

---

## Immer — Write Mutations, Get Immutability

Inside `createSlice` reducers, you can assign directly to `state`:

```js
addTodo(state, action) {
  state.items.push({ id: Date.now(), text: action.payload, done: false })
}
```

This looks like mutation — but RTK wraps reducers with Immer, which intercepts
assignments and produces a new immutable object. **This only works inside RTK** —
in plain Redux reducers you must still use spread syntax.

---

## createAsyncThunk

Replaces manual `FETCH_START / FETCH_SUCCESS / FETCH_ERROR` with automatic lifecycle actions:

```js
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const res = await fetch('https://...')
  return res.json()  // this becomes action.payload in .fulfilled
})
```

Handle the lifecycle in `extraReducers`:

```js
extraReducers(builder) {
  builder
    .addCase(fetchTodos.pending,   (state) => { state.loading = true })
    .addCase(fetchTodos.fulfilled, (state, action) => {
      state.loading = false
      state.items = action.payload
    })
    .addCase(fetchTodos.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
},
```

Use `extraReducers` (not `reducers`) for actions defined outside the slice — including thunks.

---

## configureStore

```js
const store = configureStore({
  reducer: { todos: todosReducer, filters: filtersReducer }
})
```

Replaces `createStore(combineReducers(...), applyMiddleware(thunk))`.
Thunk middleware is included automatically. Redux DevTools are enabled automatically.

---

## Your TODOs

**filtersSlice.js (TODOs 1–2):**
1. Add `setFilter(state, action) { state.status = action.payload }` inside `reducers`
2. Confirm the export line at the bottom works (it's already written)

**todosSlice.js (TODOs 3–4):**
3. Complete the `fetchTodos` payload creator — fetch the URL, return `res.json()`
4. Uncomment and fill in the `extraReducers(builder)` block

**TodoApp.jsx (TODO 5):**
5. Add `console.log(addTodo('test'))` in `handleSubmit` — verify the auto-generated type string

**When done:** the app works identically to Lesson 6, but `todosSlice.js` + `filtersSlice.js`
replace all of: actions.js, reducer.js, and the combineReducers call.

---

## You've Completed the Curriculum

You now understand:

1. **Actions** — plain objects with `type` and `payload`
2. **Reducers** — pure `(state, action) => newState` functions
3. **Store** — `createStore`, `getState`, `dispatch`
4. **React-Redux** — `Provider`, `useSelector`, `useDispatch`
5. **Component composition** — any component reads state without prop drilling
6. **combineReducers** — splitting state into slices
7. **Middleware** — wrapping dispatch; thunk for async
8. **RTK** — `createSlice`, `configureStore`, `createAsyncThunk`, Immer

In real projects, start with RTK. The earlier lessons exist so you understand
exactly what RTK is doing for you.
