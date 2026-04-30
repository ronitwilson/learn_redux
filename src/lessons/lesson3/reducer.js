// This is the completed version of the Lesson 2 reducer — provided in full
// so Lesson 3 can focus on the store, Provider, and hooks.
import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO } from './actions.js'

const initialState = { todos: [] }

export function todosReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TODO: {
      const newTodo = { id: Date.now(), text: action.payload, done: false }
      return { ...state, todos: [...state.todos, newTodo] }
    }
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload ? { ...todo, done: !todo.done } : todo
        ),
      }
    case REMOVE_TODO:
      return { ...state, todos: state.todos.filter(t => t.id !== action.payload) }
    default:
      return state
  }
}
