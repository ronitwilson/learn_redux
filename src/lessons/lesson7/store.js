import { configureStore } from '@reduxjs/toolkit'
import todosReducer from './todosSlice.js'
import filtersReducer from './filtersSlice.js'

// configureStore is RTK's replacement for createStore.
// It automatically:
//   • Includes redux-thunk middleware (no applyMiddleware needed)
//   • Enables Redux DevTools Extension
//   • Adds serialization checks in development
const store = configureStore({
  reducer: {
    todos:   todosReducer,
    filters: filtersReducer,
  },
})

export default store
