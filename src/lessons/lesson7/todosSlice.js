import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// createAsyncThunk generates three action creators automatically:
//   fetchTodos.pending   → dispatched when the async function starts
//   fetchTodos.fulfilled → dispatched when it resolves
//   fetchTodos.rejected  → dispatched when it throws
//
// TODO 3: Complete the payload creator (the async function below).
//   Fetch from 'https://jsonplaceholder.typicode.com/todos?_limit=5'
//   Parse the response as JSON and return the array.
//   You do NOT need try/catch — createAsyncThunk handles it and dispatches .rejected.
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  // your code here — two lines:
  //   const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
  //   return res.json()
})

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false, error: null },

  // EXAMPLE: RTK uses Immer internally.
  // You CAN write "mutations" here — Immer intercepts them and produces
  // a new immutable state object behind the scenes.
  // This only works inside RTK reducers — NOT in plain Redux reducers.
  reducers: {
    addTodo(state, action) {
      state.items.push({ id: Date.now(), text: action.payload, done: false })
    },
    removeTodo(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
    },
    toggleTodo(state, action) {
      const todo = state.items.find(t => t.id === action.payload)
      if (todo) todo.done = !todo.done
    },
  },

  // TODO 4: Add extraReducers to handle the fetchTodos lifecycle.
  //
  // Use the builder callback syntax:
  //
  // extraReducers(builder) {
  //   builder
  //     .addCase(fetchTodos.pending, (state) => {
  //       state.loading = true
  //       state.error = null
  //     })
  //     .addCase(fetchTodos.fulfilled, (state, action) => {
  //       state.loading = false
  //       state.items = action.payload
  //     })
  //     .addCase(fetchTodos.rejected, (state, action) => {
  //       state.loading = false
  //       state.error = action.error.message
  //     })
  // },
})

export const { addTodo, removeTodo, toggleTodo } = todosSlice.actions
export default todosSlice.reducer
