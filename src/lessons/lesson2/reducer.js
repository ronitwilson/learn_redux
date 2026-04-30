import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO } from './actions.js'

// The initial state is the starting value when no state exists yet.
const initialState = {
  todos: [],
}

// A reducer is a PURE function: (state, action) => newState
//
// Three rules:
//   1. NEVER mutate the state argument — always return a brand-new object/array.
//   2. ALWAYS handle the default case — return state unchanged for unknown actions.
//   3. Derive the initial state from the default parameter (state = initialState).

export function todosReducer(state = initialState, action) {
  switch (action.type) {

    // PROVIDED EXAMPLE — study this before writing TOGGLE and REMOVE:
    case ADD_TODO: {
      const newTodo = { id: Date.now(), text: action.payload, done: false }
      return {
        ...state,                          // copy everything else on state
        todos: [...state.todos, newTodo],  // NEW array — never push() on state.todos
      }
    }

    // TODO 1: Handle TOGGLE_TODO
    //
    // action.payload is the todo's id.
    // Return new state where the matching todo has its `done` field flipped.
    // Use .map() to build a NEW array — do NOT mutate state.todos.
    //
    // Pattern:
    //   todos: state.todos.map(todo =>
    //     todo.id === action.payload
    //       ? { ...todo, done: !todo.done }   ← new object for the changed todo
    //       : todo                            ← same reference for unchanged todos
    //   )

    // TODO 2: Handle REMOVE_TODO
    //
    // action.payload is the todo's id.
    // Return new state with that todo filtered out.
    // Use .filter() to build a NEW array.
    //
    // Pattern:
    //   todos: state.todos.filter(todo => todo.id !== action.payload)

    // TODO 3: Replace this placeholder with the real default case:
    //   default:
    //     return state
    //
    // The rule: always return state for unknown actions, or the app will crash.
    default:
      return state  // placeholder — keeps the app running until you've done TODOs 1 & 2

  }
}
