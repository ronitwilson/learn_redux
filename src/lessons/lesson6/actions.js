export const ADD_TODO        = 'ADD_TODO'
export const REMOVE_TODO     = 'REMOVE_TODO'
export const TOGGLE_TODO     = 'TOGGLE_TODO'
export const CLEAR_COMPLETED = 'CLEAR_COMPLETED'

// TODO 1: Define these three async action type constants:
// export const FETCH_TODOS_START   = 'FETCH_TODOS_START'
// export const FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS'
// export const FETCH_TODOS_ERROR   = 'FETCH_TODOS_ERROR'

export function addTodo(text) {
  return { type: ADD_TODO, payload: text }
}

export function removeTodo(id) {
  return { type: REMOVE_TODO, payload: id }
}

export function toggleTodo(id) {
  return { type: TOGGLE_TODO, payload: id }
}

export function clearCompleted() {
  return { type: CLEAR_COMPLETED }
}

// TODO 4: Complete this thunk (async action creator).
//
// A thunk is a function that returns ANOTHER function.
// redux-thunk intercepts it and calls it with (dispatch, getState).
// This lets you dispatch multiple actions over time — perfect for async work.
//
// Steps to implement:
//   1. dispatch({ type: FETCH_TODOS_START })
//   2. const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
//   3. const data = await res.json()
//   4. dispatch({ type: FETCH_TODOS_SUCCESS, payload: data })
//
//   Wrap steps 2–4 in try/catch.
//   On error: dispatch({ type: FETCH_TODOS_ERROR, payload: error.message })
export function fetchTodosThunk() {
  return async function (dispatch) {
    // your code here
  }
}
