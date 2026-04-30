// ─────────────────────────────────────────────────────────────────────────────
// ACTION TYPE CONSTANTS
//
// An action type is a string that names WHAT happened.
// We store them as constants so that a typo causes a ReferenceError immediately.
//   BAD:  dispatch({ type: 'ADD_TODOO' })   → silently does nothing
//   GOOD: dispatch({ type: ADD_TODO })       → throws ReferenceError on typo
// ─────────────────────────────────────────────────────────────────────────────

export const ADD_TODO = 'ADD_TODO'

// TODO 1: Define REMOVE_TODO — set it to the string 'REMOVE_TODO'

// TODO 2: Define TOGGLE_TODO — set it to the string 'TOGGLE_TODO'


// ─────────────────────────────────────────────────────────────────────────────
// ACTION CREATORS
//
// A function that returns an action object.
// They are "factories" — call them with data, get a ready-made action back.
// ─────────────────────────────────────────────────────────────────────────────

// PROVIDED EXAMPLE — study this, then write the ones below:
export function addTodo(text) {
  // The `payload` field is the FSA (Flux Standard Action) convention for carrying data.
  return { type: ADD_TODO, payload: text }
}

// TODO 3: Write removeTodo(id)
//   It should return: { type: REMOVE_TODO, payload: id }

// TODO 4: Write toggleTodo(id)
//   It should return: { type: TOGGLE_TODO, payload: id }
