export const ADD_TODO    = 'ADD_TODO'
export const REMOVE_TODO = 'REMOVE_TODO'
export const TOGGLE_TODO = 'TOGGLE_TODO'

// TODO 5: Define CLEAR_COMPLETED = 'CLEAR_COMPLETED'

export function addTodo(text) {
  return { type: ADD_TODO, payload: text }
}

export function removeTodo(id) {
  return { type: REMOVE_TODO, payload: id }
}

export function toggleTodo(id) {
  return { type: TOGGLE_TODO, payload: id }
}

// TODO 5: Write clearCompleted()
//   Returns: { type: CLEAR_COMPLETED }
//   No payload needed — it clears ALL completed todos at once.
