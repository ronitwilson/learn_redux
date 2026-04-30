import { legacy_createStore as createStore, combineReducers } from 'redux'
import { todosReducer } from './todosReducer.js'
import { filtersReducer } from './filtersReducer.js'

// combineReducers creates one root reducer from multiple slice reducers.
// Each slice reducer only ever sees and manages its OWN piece of state:
//   todosReducer   → manages state.todos
//   filtersReducer → manages state.filters
//
// After completing filtersReducer.js, the full state shape will be:
//   {
//     todos:   { todos: [...] },
//     filters: { status: 'all' },
//   }
//
// Notice the nesting! state.todos.todos is the array — not state.todos.
// That's because the 'todos' key in combineReducers wraps todosReducer's output.

const rootReducer = combineReducers({
  todos:   todosReducer,
  filters: filtersReducer,
})

const store = createStore(rootReducer)

export default store
