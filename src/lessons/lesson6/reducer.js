import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO, CLEAR_COMPLETED } from './actions.js'
// TODO 1: also import FETCH_TODOS_START, FETCH_TODOS_SUCCESS, FETCH_TODOS_ERROR

const initialState = {
  todos:   [],
  loading: false,  // true while a fetch is in progress
  error:   null,   // holds an error message string if fetch failed
}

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

    // PROVIDED EXAMPLE — study this, then handle SUCCESS and ERROR below:
    case 'FETCH_TODOS_START':
      return { ...state, loading: true, error: null }

    // TODO 2: Handle FETCH_TODOS_SUCCESS
    //   action.payload is an array of todo objects from the API.
    //   Set loading: false, replace todos with action.payload, keep error: null.
    //   return { ...state, loading: false, todos: action.payload }

    // TODO 3: Handle FETCH_TODOS_ERROR
    //   action.payload is the error message string.
    //   Set loading: false, keep todos as-is, set error: action.payload.
    //   return { ...state, loading: false, error: action.payload }

    default:
      return state
  }
}
