import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO } from './actions.js'
// TODO 5: also import CLEAR_COMPLETED here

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

    // TODO 5: Handle CLEAR_COMPLETED
    //   Filter out all todos where done === true.
    //   return { ...state, todos: state.todos.filter(t => !t.done) }

    default:
      return state
  }
}
