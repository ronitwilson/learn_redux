// This reducer is complete — provided so you can focus on filtersReducer.
import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO, CLEAR_COMPLETED } from './actions.js'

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
    case CLEAR_COMPLETED:
      return { ...state, todos: state.todos.filter(t => !t.done) }
    default:
      return state
  }
}
