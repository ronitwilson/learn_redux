export const ADD_TODO        = 'ADD_TODO'
export const REMOVE_TODO     = 'REMOVE_TODO'
export const TOGGLE_TODO     = 'TOGGLE_TODO'
export const CLEAR_COMPLETED = 'CLEAR_COMPLETED'

// TODO 1: Define SET_FILTER = 'SET_FILTER'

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

// TODO 2: Write setFilter(status)
//   status is one of: 'all' | 'active' | 'completed'
//   Returns: { type: SET_FILTER, payload: status }
