import { legacy_createStore as createStore } from 'redux'
import { todosReducer } from './reducer.js'

// createStore takes a reducer and returns a store object with three methods:
//   store.getState()        — read the current state snapshot
//   store.dispatch(action)  — send an action to the reducer
//   store.subscribe(fn)     — register a callback that fires after every dispatch
//
// We only call this once. The single store holds ALL app state.
const store = createStore(todosReducer)

export default store
