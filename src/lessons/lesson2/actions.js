// All action types and creators are provided in full for this lesson.
// Your TODOs are in reducer.js and TodoApp.jsx.

export const ADD_TODO    = 'ADD_TODO'
export const REMOVE_TODO = 'REMOVE_TODO'
export const TOGGLE_TODO = 'TOGGLE_TODO'

export function addTodo(text) {
  return { type: ADD_TODO, payload: text }
}

export function removeTodo(id) {
  return { type: REMOVE_TODO, payload: id }
}

export function toggleTodo(id) {
  return { type: TOGGLE_TODO, payload: id }
}
